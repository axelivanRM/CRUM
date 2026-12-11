import { Router } from "express";
import controller from "../controllers/hospitals.controller.js";

const router = Router();

router.get("/", controller.getHospitals);

export default router;
