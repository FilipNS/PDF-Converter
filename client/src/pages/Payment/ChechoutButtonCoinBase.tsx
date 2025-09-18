import axios from "axios";

export default function CheckoutPage() {
  const handleCoinbasePay = async () => {
    const { data } = await axios.post("http://localhost:5000/api/pay/coinbase");
    window.location.href = data.url;
  };

  return (
    <button
      onClick={handleCoinbasePay}
      className="bg-yellow-500 text-white px-4 py-2 rounded"
    >
      Pay with Coinbase (Crypto)
    </button>
  );
}
