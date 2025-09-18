import { auth, db } from "../utils/firebase.js";

// signup (email + password kreiraš iz frontenda preko Firebase SDK)
// ovde možeš samo da dodaš usera u Firestore
export const signup = async (req, res) => {
  try {
    const { uid, email } = req.body; // UID iz Firebase frontend SDK
    await db.collection("users").doc(uid).set({ email, createdAt: Date.now() });
    res.json({ message: "User kreiran i dodat u Firestore" });
  } catch (err) {
    res.status(500).json({ message: "Greška signup", error: err.message });
  }
};

export const login = async (req, res) => {
  // login se radi iz frontenda (Firebase SDK vrati token)
  res.json({ message: "Login se radi sa Firebase frontend SDK" });
};

export const googleAuth = async (req, res) => {
  res.json({ message: "Google auth ide preko Firebase frontend SDK" });
};

export const appleAuth = async (req, res) => {
  res.json({ message: "Apple auth ide preko Firebase frontend SDK" });
};
