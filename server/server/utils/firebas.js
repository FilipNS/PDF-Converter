import admin from "firebase-admin";
import { readFileSync } from "fs";
import path from "path";

const serviceAccountPath = path.resolve("firebase-service-account.json");

// učitaj service account key
const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf8"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "<your-project-id>.appspot.com",
});

export const db = admin.firestore();
export const auth = admin.auth();
export const bucket = admin.storage().bucket();
