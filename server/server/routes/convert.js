import express from "express";
import { uploadFile, convertFile } from "../controllers/convertController.js";

const router = express.Router();

router.post("/upload", uploadFile);
router.post("/convert", convertFile);

export default router;
