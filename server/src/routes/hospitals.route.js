import { Router } from "express";
import controller from "../controllers/hospitals.controller.js";
import middleware from "../middlewares/hospital.middleware.js";

const router = Router();

router.get("/", controller.getHospitals);
router.put("/:id", middleware.validateHospitalUpdate, controller.update);
router.post("/", middleware.validateHospitalRequest, controller.register);
router.delete("/:id", controller.remove);
export default router;
