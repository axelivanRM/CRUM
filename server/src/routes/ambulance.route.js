import { Router } from "express";
import auth from "../middlewares/auth.middleware.js";
import controller from "../controllers/ambulance.controller.js";

const router = Router();

// Middleware
router.use("/", auth.ambulance);

// Routes
router.get("/data", controller.getData);

export default router;
