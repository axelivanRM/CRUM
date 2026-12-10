import { Router } from "express";
import auth from "../middlewares/auth.middleware.js";
import controller from "../controllers/operator.controller.js";

const router = Router();

// Middleware
router.use("/", auth.operator);

// Routes
router.get("/data", controller.getData);
router.post("/message", controller.sendMessage);

export default router;
