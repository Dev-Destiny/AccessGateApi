import { Router } from "express";
import { login, refreshAccessToken, signup } from "../controllers/auth.controller.js";
const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/signup", signup);
authRouter.post("/refresh", refreshAccessToken)



export default authRouter;