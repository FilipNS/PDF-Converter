// src/pages/PaymentSuccessPayPal.jsx
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function PaymentSuccessPayPal({ userId }) {
  const query = useQuery();
  const token = query.get("token"); // PayPal orderId is passed as token
  const [status, setStatus] = useState("Processing...");

  useEffect(() => {
    const capture = async () => {
      if (!token) {
        setStatus("No token provided");
        return;
      }
      try {
        const res = await axios.post("/api/payments/capture-paypal-order", { orderId: token, userId });
        if (res.data.success) setStatus("Payment captured — success!");
        else setStatus("Capture did not return success");
      } catch (err) {
        console.error(err);
        setStatus("Capture failed");
      }
    };
    capture();
  }, [token, userId]);

  return <div>{status}</div>;
}
