import { Router } from "express";
import controller from "../controllers/tracking.controller.js";

const router = Router();

// Controller
router.post("/new", controller.newTracking);

export default router;
