import { Router } from "express";
import auth from "../middlewares/auth.middleware.js";
import controller from "../controllers/operator.controller.js";

const router = Router();

// Middleware
router.use("/", auth.operator);

// Routes
router.get("/data", controller.getData);

export default router;
