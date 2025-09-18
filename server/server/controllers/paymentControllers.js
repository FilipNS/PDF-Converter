// server/controllers/paymentsController.js
import { paypalClient, paypalSdkObj } from "../utils/paypal.js";
import { CoinbaseCharge } from "../utils/coinbase.js";
import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();
const db = admin.firestore();

/**
 * CREATE PAYPAL ORDER -> returns approveUrl + orderId
 * body: { amount, currency, userId, description }
 */
export const createPayPalOrder = async (req, res) => {
  try {
    const { amount, currency = "USD", userId, description = "Purchase" } = req.body;
    if (!amount || !userId) return res.status(400).json({ error: "amount & userId required" });

    const request = new paypalSdkObj.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [{
        amount: { currency_code: currency, value: amount.toString() },
        description
      }],
      application_context: {
        brand_name: "My App",
        user_action: "PAY_NOW",
        return_url: `${process.env.FRONTEND_URL}/payment-success/paypal`, // PayPal will append ?token=<ORDERID>
        cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`
      }
    });

    const response = await paypalClient.execute(request);
    const order = response.result;
    // find approve link
    const approveLink = order.links.find(l => l.rel === "approve")?.href;
    // store minimal metadata in firestore (optional)
    await db.collection("payments").doc(order.id).set({ userId, orderId: order.id, status: "CREATED", provider: "paypal", createdAt: Date.now(), amount, currency });
    res.json({ orderId: order.id, approveUrl: approveLink });
  } catch (err) {
    console.error("createPayPalOrder:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * CAPTURE PAYPAL ORDER -> call after user is redirected back (frontend will call it)
 * body: { orderId, userId }
 */
export const capturePayPalOrder = async (req, res) => {
  try {
    const { orderId, userId } = req.body;
    if (!orderId || !userId) return res.status(400).json({ error: "orderId & userId required" });

    const request = new paypalSdkObj.orders.OrdersCaptureRequest(orderId);
    request.requestBody({});

    const captureResp = await paypalClient.execute(request);
    const capture = captureResp.result;
    // Update Firestore
    await db.collection("payments").doc(orderId).set({
      status: "COMPLETED",
      capture,
      userId,
      updatedAt: Date.now()
    }, { merge: true });

    // grant product/subscription in user's doc
    await db.collection("users").doc(userId).set({
      subscription: { status: "active", provider: "paypal", orderId }
    }, { merge: true });

    res.json({ success: true, capture });
  } catch (err) {
    console.error("capturePayPalOrder:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * PayPal webhook endpoint (optional)
 */
export const paypalWebhook = async (req, res) => {
  // NOTE: verifying PayPal webhook signature requires additional calls to PayPal API,
  // for simplicity we accept the event but you should verify with PayPal's verify API in prod.
  try {
    const event = req.body; // ensure raw body handled if necessary
    console.log("PayPal webhook event:", event.event_type);
    // handle events like PAYMENT.CAPTURE.COMPLETED
    res.json({ received: true });
  } catch (err) {
    console.error("paypalWebhook:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * CREATE Coinbase Charge
 * body: { amount, currency, name, description, userId }
 */
export const createCoinbaseCharge = async (req, res) => {
  try {
    const { amount, currency = "USD", name = "Purchase", description = "", userId } = req.body;
    if (!amount || !userId) return res.status(400).json({ error: "amount & userId required" });

    const chargeData = {
      name,
      description,
      local_price: { amount: amount.toString(), currency },
      pricing_type: "fixed_price",
      metadata: { userId },
      redirect_url: `${process.env.FRONTEND_URL}/payment-success/coinbase`,
      cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`
    };

    const charge = await CoinbaseCharge.create(chargeData);
    // Save to firestore
    await db.collection("payments").doc(charge.id).set({
      provider: "coinbase",
      userId,
      chargeId: charge.id,
      status: charge.status,
      createdAt: Date.now(),
      amount,
      currency
    });

    res.json({ hosted_url: charge.hosted_url, charge });
  } catch (err) {
    console.error("createCoinbaseCharge:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Coinbase webhook
 * you must verify header 'x-cc-webhook-signature' using Coinbase library or manually
 */
export const coinbaseWebhook = async (req, res) => {
  try {
    const signature = req.headers["x-cc-webhook-signature"];
    const rawBody = req.rawBody || req.body; // ensure raw body is passed
    // Coinbase library can verify but here we assume success — in prod, verify using shared secret
    const event = req.body;
    console.log("Coinbase webhook:", event.type);
    const charge = event.data;
    if (charge && charge.code) {
      // example: charge.code used as id
      const chargeId = charge.id || charge.code;
      // if charge.status == 'CONFIRMED' or 'COMPLETED', mark payment
      if (charge.timeline && charge.timeline.some(t => t.status === "COMPLETED" || t.status === "CONFIRMED")) {
        // read metadata.userId
        const userId = charge.metadata?.userId;
        if (userId) {
          await db.collection("users").doc(userId).set({
            subscription: { status: "active", provider: "coinbase", chargeId }
          }, { merge: true });
        }
        await db.collection("payments").doc(charge.id).set({ status: "COMPLETED", updatedAt: Date.now() }, { merge: true });
      }
    }
    res.json({ received: true });
  } catch (err) {
    console.error("coinbaseWebhook:", err);
    res.status(500).json({ error: err.message });
  }
};
