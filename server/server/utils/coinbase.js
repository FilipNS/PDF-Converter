// utils/coinbase.js
import { Client, resources, Webhook } from "coinbase-commerce-node";

const { Charge } = resources;

Client.init(process.env.COINBASE_API_KEY);

export const createCharge = async () => {
  return await Charge.create({
    name: "Premium Plan",
    description: "Purchase Premium Plan with crypto",
    local_price: { amount: "50.00", currency: "USD" },
    pricing_type: "fixed_price",
    redirect_url: "http://localhost:5173/success",
    cancel_url: "http://localhost:5173/cancel",
  });
};

export const verifyWebhook = (rawBody, signature) => {
  return Webhook.verifyEventBody(
    rawBody,
    signature,
    process.env.COINBASE_WEBHOOK_SECRET
  );
};
