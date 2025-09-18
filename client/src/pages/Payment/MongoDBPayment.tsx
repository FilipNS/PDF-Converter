import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/payments");

const PaymentSchema = new mongoose.Schema({
  provider: String,
  status: String,
  amount: Number,
  currency: String,
  userEmail: String,
  createdAt: { type: Date, default: Date.now },
});

const Payment = mongoose.model("Payment", PaymentSchema);

// Primer snimanja
async function savePayment(provider, amount, currency, userEmail) {
  await Payment.create({ provider, status: "success", amount, currency, userEmail });
}
