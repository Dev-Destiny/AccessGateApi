import { Router } from "express";
import { login, logout, refreshAccessToken, signup } from "../controllers/auth.controller.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/signup", signup);
authRouter.post("/refresh", refreshAccessToken)
authRouter.post("/logout", authenticateToken, logout)



export default authRouter;