import { Router } from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import {
  getMe,
  login,
  signup,
  updateProfile,
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.get("/me", authenticateToken, getMe);
authRouter.patch("/", authenticateToken, updateProfile);
authRouter.post("/signup", signup);
authRouter.post("/login", login);

export default authRouter;
