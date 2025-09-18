import express from "express";
import { login, signup, googleAuth, appleAuth } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleAuth);
router.post("/apple", appleAuth);

export default router;
