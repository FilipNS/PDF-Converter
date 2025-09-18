import React from "react";
import axios from "axios";

export const PaymentButtons = () => {
  const handlePay = async (provider: "stripe" | "paypal" | "coinbase") => {
    try {
      const res = await axios.post(`http://localhost:5000/pay/${provider}`);
      window.location.href = res.data.url; // redirekt
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => handlePay("stripe")}
        className="px-4 py-2 bg-purple-600 text-white rounded"
      >
        Pay with Stripe
      </button>

      <button
        onClick={() => handlePay("paypal")}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Pay with PayPal
      </button>

      <button
        onClick={() => handlePay("coinbase")}
        className="px-4 py-2 bg-orange-500 text-white rounded"
      >
        Pay with Coinbase
      </button>
    </div>
  );
};
