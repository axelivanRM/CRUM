import { Router } from "express";
import middleware from "../middlewares/users.middleware.js";
import controller from "../controllers/users.controller.js";

const router = Router();

// Middleware
router.use("/register/:role", middleware.validateRegistrationRequest);

// Routes
router.post("/register/:role", controller.register);
router.get("/", controller.getUsersList);
router.delete("/:id", controller.remove);
router.put("/:id", middleware.validateUpdateRequest, controller.update);

export default router;
