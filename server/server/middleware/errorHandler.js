export const errorHandler = (err, req, res, next) => {
  console.error("❌ Greška:", err.message);
  res.status(500).json({ message: "Server error", error: err.message });
};
