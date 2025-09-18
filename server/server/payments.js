// server/payments.js  (ili ubaci u server.js)
import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2022-11-15" });

const router = express.Router();

/**
 * Kreiraj Checkout Session
 * body: { priceId, mode = 'payment'|'subscription', customerEmail? }
 */
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { priceId, mode = "payment", customerEmail } = req.body;

    // Opcionalno: kreiraj customer ako hoćeš da čuvaš u Stripe-u
    let customer = undefined;
    if (customerEmail) {
      customer = await stripe.customers.create({ email: customerEmail });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode, // 'payment' ili 'subscription'
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
      customer: customer?.id,
      // moguća podesavanja za recurring/coupon/trial itd.
    });

    // Vrati sessionId (možeš vratiti session.url ili id)
    res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("Stripe create session error:", err);
    res.status(500).json({ error: err.message });
  }
});

/**
 * Webhook endpoint - OBAVEZNO verifikuj signature
 * Napomena: koristi express.raw za ovaj endpoint (ne express.json)
 */
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Obrada događaja
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        console.log("Checkout session completed:", session.id);
        // TODO: fulfill order: dodeli proizvod/paket korisniku, snimi u DB/Firestore
        // primer: await saveOrderToDB(session);
        break;
      }
      case "invoice.paid": {
        // subscription success
        break;
      }
      case "invoice.payment_failed": {
        // handle failed payment
        break;
      }
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  }
);

export default router;
