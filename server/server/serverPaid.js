import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import paypal from "paypal-rest-sdk";
import CoinbaseCommerce from "coinbase-commerce-node";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// STRIPE
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// PAYPAL
paypal.configure({
  mode: "sandbox", // "live" za produkciju
  client_id: process.env.PAYPAL_CLIENT_ID,
  client_secret: process.env.PAYPAL_CLIENT_SECRET,
});

// COINBASE
const { Client, resources } = CoinbaseCommerce;
const { Charge } = resources;
Client.init(process.env.COINBASE_API_KEY);

// STRIPE endpoint
app.post("/pay/stripe", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: "Premium Plan" },
            unit_amount: 5000, // $50
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Stripe webhook (mora raw body middleware)
import bodyParser from "body-parser";

app.post("/webhook/stripe", bodyParser.raw({ type: "application/json" }), (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    console.log("✅ Stripe Payment Success:", session.id, session.customer_email);
    // TODO: snimi u bazu (User, status = paid)
  }

  res.json({ received: true });
});


// PAYPAL endpoint
app.post("/pay/paypal", (req, res) => {
  const create_payment_json = {
    intent: "sale",
    payer: { payment_method: "paypal" },
    redirect_urls: {
      return_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    },
    transactions: [
      {
        item_list: {
          items: [{ name: "Premium Plan", sku: "001", price: "50.00", currency: "USD", quantity: 1 }],
        },
        amount: { currency: "USD", total: "50.00" },
        description: "Premium plan purchase",
      },
    ],
  };

  paypal.payment.create(create_payment_json, (error, payment) => {
    if (error) {
      res.status(500).json({ error });
    } else {
      const approvalUrl = payment.links.find((l) => l.rel === "approval_url").href;
      res.json({ url: approvalUrl });
    }
  });
});

app.post("/webhook/paypal", (req, res) => {
  const body = req.body;
  console.log("🔔 PayPal Webhook Event:", body.event_type);

  if (body.event_type === "PAYMENT.SALE.COMPLETED") {
    const sale = body.resource;
    console.log("✅ PayPal Payment Success:", sale.id, sale.amount);
    // TODO: snimi u bazu
  }

  res.sendStatus(200);
});


// COINBASE endpoint
app.post("/pay/coinbase", async (req, res) => {
  try {
    const charge = await Charge.create({
      name: "Premium Plan",
      description: "Purchase Premium Plan with crypto",
      local_price: { amount: "50.00", currency: "USD" },
      pricing_type: "fixed_price",
      redirect_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({ url: charge.hosted_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/webhook/coinbase", bodyParser.raw({ type: "application/json" }), (req, res) => {
  const signature = req.headers["x-cc-webhook-signature"];
  try {
    const event = CoinbaseCommerce.Webhook.verifyEventBody(
      req.body.toString(),
      signature,
      process.env.COINBASE_WEBHOOK_SECRET
    );

    if (event.type === "charge:confirmed") {
      const charge = event.data;
      console.log("✅ Coinbase Payment Success:", charge.code, charge.pricing.local);
      // TODO: snimi u bazu
    }

    res.status(200).send("ok");
  } catch (error) {
    console.error("❌ Coinbase Webhook Error:", error.message);
    res.status(400).send("Invalid signature");
  }
});

// GET all payments
app.get("/api/payments", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch payments" });
  }
});



app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
