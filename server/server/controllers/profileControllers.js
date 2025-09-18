import { db } from "../utils/firebase.js";

export const getProfile = async (req, res) => {
  try {
    const userDoc = await db.collection("users").doc(req.user.uid).get();
    res.json(userDoc.data());
  } catch (err) {
    res.status(500).json({ message: "Greška getProfile", error: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    await db.collection("users").doc(req.user.uid).update(req.body);
    res.json({ message: "Profil ažuriran" });
  } catch (err) {
    res.status(500).json({ message: "Greška updateProfile", error: err.message });
  }
};

export const changePassword = async (req, res) => {
  // Password menjaš iz frontenda (Firebase SDK)
  res.json({ message: "Lozinka se menja iz Firebase frontend SDK-a" });
};
