import controller from "../controllers/assignments.controller.js";
import { Router } from "express";

const router = Router();

router.get("/", controller.getAssignments);

export default router;