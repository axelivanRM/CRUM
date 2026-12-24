import { Router } from "express";
import auth from "../middlewares/auth.middleware.js";
import middleware from "../middlewares/emergencies.middleware.js";
import controller from "../controllers/emergencies.controller.js";

const router = Router();

// Middleware
router.use("/", auth.operator);

// Controller
router.post("/new", middleware.validateEmergency, controller.newEmergency);
router.get("/", controller.getEmergencies);

export default router;
