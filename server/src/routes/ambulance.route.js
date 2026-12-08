import controller from "../controllers/ambulance.controller.js";
import { Router } from "express";

const router = Router();

router.get("/:ambulanceId", controller.getAmbulanceById);

export default router;

