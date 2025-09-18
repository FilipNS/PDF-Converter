// src/components/CoinbaseButton.jsx
import React, { useState } from "react";
import axios from "axios";

export default function CoinbaseButton({ amount, currency = "USD", userId, name = "Purchase" }) {
  const [loading, setLoading] = useState(false);

  const handleCoinbase = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/payments/create-coinbase-charge", { amount, currency, name, userId });
      const { hosted_url } = res.data;
      if (hosted_url) window.location.href = hosted_url;
      else alert("No hosted URL returned");
    } catch (err) {
      console.error(err);
      alert("Coinbase checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return <button onClick={handleCoinbase} disabled={loading}>{loading ? "Redirecting..." : `Pay ${amount} ${currency}`}</button>;
}
