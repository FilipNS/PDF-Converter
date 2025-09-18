import { bucket } from "../utils/firebase.js";

export const uploadFile = async (req, res) => {
  // ovde upload na Firebase Storage
  res.json({ message: "Fajl uploadovan u Firebase Storage" });
};

export const convertFile = async (req, res) => {
  res.json({ message: "Konverzija fajla (placeholder)" });
};
