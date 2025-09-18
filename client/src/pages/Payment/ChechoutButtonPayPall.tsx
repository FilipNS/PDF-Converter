/*import { useEffect } from "react";

declare global {
  interface Window {
    paypal: any;
  }
}

export default function CheckoutPage() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=YOUR_PAYPAL_CLIENT_ID`;
    script.async = true;
    script.onload = () => {
      window.paypal.Buttons({
        createOrder: async () => {
          const res = await fetch("/api/payments/paypal/create-order", {
            method: "POST",
          });
          const data = await res.json();
          return data.id;
        },
        onApprove: async (data: any) => {
          const res = await fetch("/api/payments/paypal/capture-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderID: data.orderID }),
          });
          const result = await res.json();
          alert("Payment successful ✅");
        },
      }).render("#paypal-button-container");
    };
    document.body.appendChild(script);
  }, []);

  return <div id="paypal-button-container"></div>;
}
*/