import { Router } from "express";
import controller from "../controllers/auth.controller.js";

const router = Router();

//controller
router.post("/login", controller.login);
router.get("/verify-token", controller.verifyToken);
router.post("/logout", controller.logOut);

export default router;
