// src/components/PayPalButton.jsx
import React, { useState } from "react";
import axios from "axios";

/**
 * props:
 *  amount - number (ex: 9.99)
 *  currency - 'USD'
 *  userId - firestore uid
 */
export default function PayPalButton({ amount, currency = "USD", userId }) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const resp = await axios.post("/api/payments/create-paypal-order", { amount, currency, userId });
      const { approveUrl } = resp.data;
      if (approveUrl) {
        window.location.href = approveUrl; // redirect user to PayPal approval
      } else {
        alert("No approve URL returned");
      }
    } catch (err) {
      console.error(err);
      alert("Checkout creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={loading}>
      {loading ? "Processing..." : `Pay ${currency} ${amount}`}
    </button>
  );
}
