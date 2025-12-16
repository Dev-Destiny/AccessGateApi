import { config } from "dotenv";
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JWTUserPayload } from "../types/auth.types.js";
import { logAudit } from "../utils/auditLogger.utils.js";
config();

export const authenticateToken = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const token = req.headers["authorization"]?.split(" ")[1];
	if (!token) {
		await logAudit({req, action: "ACCESS_DENIED"})
		return res.status(401).json({ message: "Access token is missing" });
	}
	const secret = process.env.JWT_SECRET as string;

	jwt.verify(token, secret, async (err, user) => {
		if (err) {
			await logAudit({req, action: "ACCESS_DENIED"})
			return res.status(403).json({ message: "Invalid access token" });
		}
		// @ts-ignore
		req.user = user as JWTUserPayload;

		next();
	});
};
