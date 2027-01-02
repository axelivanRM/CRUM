import { Router } from "express";
import middleware from "../middlewares/params.middleware.js";
import controller from "../controllers/params.controller.js";

const router = Router();

router.get("/", controller.getParams);
router.put("/", middleware.validateParamsUpdate, controller.updateParams);

export default router;