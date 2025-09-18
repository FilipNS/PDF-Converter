// server/routes/payments.js
import express from "express";
import {
  createPayPalOrder,
  capturePayPalOrder,
  paypalWebhook,
  createCoinbaseCharge,
  coinbaseWebhook
} from "../controllers/paymentsController.js";

const router = express.Router();

router.post("/create-paypal-order", createPayPalOrder);
router.post("/capture-paypal-order", capturePayPalOrder);

// For PayPal webhooks (use express.raw on mounting)
router.post("/webhook/paypal", paypalWebhook);

router.post("/create-coinbase-charge", createCoinbaseCharge);
router.post("/webhook/coinbase", coinbaseWebhook);

// routes/coinbase.js
import express from "express";
import bodyParser from "body-parser";
import { createCharge, verifyWebhook } from "../utils/coinbase.js";

// kreiranje plaćanja
router.post("/pay/coinbase", async (req, res) => {
  try {
    const charge = await createCharge();
    res.json({ url: charge.hosted_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// webhook
router.post(
  "/webhook/coinbase",
  bodyParser.raw({ type: "application/json" }),
  (req, res) => {
    const signature = req.headers["x-cc-webhook-signature"];
    try {
      const event = verifyWebhook(req.body.toString(), signature);

      if (event.type === "charge:confirmed") {
        const charge = event.data;
        console.log("✅ Coinbase Payment Success:", charge.code);
        // TODO: upiši u Firestore: userId, status=paid, plan=premium
      }

      res.status(200).send("ok");
    } catch (error) {
      console.error("❌ Coinbase Webhook Error:", error.message);
      res.status(400).send("Invalid signature");
    }
  }
);

export default router;


