import { Router } from "express";
import controller from "../controllers/hospitals.controller.js";
import middleware from "../middlewares/hospital.middleware.js";

const router = Router();

router.get("/", controller.getHospitals);
router.put("/:id", controller.update);
router.post("/", middleware.validateHospitalRequest, controller.register);

export default router;
