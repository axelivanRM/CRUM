import { Router } from "express";
import controller from "../controllers/message.controller.js";

const router = Router();

// Routes
router.post("/send", controller.sendMessage);

export default router;
