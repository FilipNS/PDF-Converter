// src/components/CheckoutButton.jsx
import React from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutButton({ priceId, userEmail }) {
  const handleCheckout = async () => {
    try {
      const resp = await fetch("/api/payments/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, mode: "payment", customerEmail: userEmail }),
      });
      const data = await resp.json();
      const stripe = await stripePromise;
      // Ako Stripe vrati URL, direktno preusmeri:
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      // Ili koristi redirectToCheckout sa sessionId
      const { error } = await stripe.redirectToCheckout({ sessionId: data.id });
      if (error) console.error(error);
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <button onClick={handleCheckout}>
      Buy
    </button>
  );
}
