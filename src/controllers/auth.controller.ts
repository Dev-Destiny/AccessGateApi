import { response, type Request, type Response } from "express";
import { User } from "../models/User.js";
import type {
	JWTUserPayload,
	LoginPayload,
	SignUpPayload,
} from "../types/auth.types.js";
import bcrypt from "bcrypt";
import { config } from "dotenv";
import jwt from "jsonwebtoken";
import { logAudit } from "../utils/auditLogger.utils.js";
import { generateRefreshToken } from "../utils/refreshTokenGenerator.utils.js";
import { RefreshTokens } from "../models/RefreshToken.js";
import type { RefreshTokenSchema, UserSchema } from "../types/user.types.js";
config();

export const login = async (req: Request, res: Response) => {
	try {
		// Get email and password from request body
		const { email, password } = req.body as LoginPayload;

		// Check if user email exists
		const userExists = await User.findOne({ where: { email } });

		if (!userExists) {
			await logAudit({ req, action: "FAILED_LOGIN" });
			return res
				.status(404)
				.json({ message: "User with this email does not exist" });
		}

		const user = userExists.toJSON();

		// Check if password is valid
		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			await logAudit({ req, action: "FAILED_LOGIN", user_id: user.id });
			return res.status(401).json({ message: "Invalid credentials" });
		}

		// Generate JWT token upon successful login
		const payload: JWTUserPayload = {
			user_id: user.id,
			email: user.email,
			role: user.role,
		};

		const secret = process.env.JWT_SECRET as string;
		const token = jwt.sign(payload, secret, { expiresIn: "15m" });

		// Generating the refreshToken upon login
		const refreshToken = await generateRefreshToken(user.id);
		console.log(refreshToken);
		res.cookie("refresh_token", refreshToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			maxAge: 30 * 24 * 60 * 60 * 1000,
			sameSite: "strict",
		});

		await logAudit({ req, action: "LOGIN", user_id: user.id }); // Logging the login action...hehe...get it...logging 😊

		// Return success response with token
		return res
			.status(200)
			.json({ message: "Login Successful!", token: token });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
};

export const signup = async (req: Request, res: Response) => {
	try {
		const { name, email, password } = req.body as SignUpPayload;
		const alreadyExist = await User.findOne({ where: { email } });

		if (alreadyExist) {
			return res
				.status(403)
				.json({ message: "User with this email already exists" });
		}

		const newUser = (
			await User.create({
				name,
				email,
				role: "user",
				password,
				lastLogin: new Date(),
			})
		).toJSON();

		await logAudit({ req, action: "SIGNUP", user_id: newUser.id }); // Logging the signup action
		return res
			.status(201)
			.json({ message: "User created successfully", userId: newUser.id });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		console.log(error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export const refreshAccessToken = async (req: Request, res: Response) => {
	try {
		const refreshToken = req.cookies.refresh_token as string;
		if (!refreshToken) {
			return res
				.status(401)
				.json({ message: "Refresh token not found." });
		}
		const stored = await RefreshTokens.findOne({
			where: { token: refreshToken },
		});
		if (!stored) {
			return res.status(403).json({ message: "Invalid refresh token" });
		}

		const refreshTokenData = stored.toJSON() as RefreshTokenSchema;
		if (refreshTokenData.expiresAt < new Date()) {
			return res.status(403).json({ message: "Refresh token expired." });
		}

		const user = await User.findByPk(refreshTokenData.user_id);
		if (!user) {
			return res.status(404).json({ message: "User not found." });
		}
		const { email, role } = user.toJSON() as UserSchema;

		const payload = { user_id: refreshTokenData.user_id, email, role };
		const secret = process.env.JWT_SECRET as string;
		const newAccessToken = jwt.sign(payload, secret, { expiresIn: "15m" });

		return res.status(200).json({message: "Token refreshed successfuly.", token: newAccessToken})
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error!" });
	}
};

export const logout = async (req: Request, res: Response) => {
	// @ts-ignore
	const { user_id } = req.user as JWTUserPayload;
	const refreshToken = req.cookies.refresh_token;
	try {
		console.log(refreshToken)
		if (refreshToken) {
			await RefreshTokens.destroy({ where: { token: refreshToken } });
		}

		res.clearCookie("refresh_token");
		await logAudit({ req, action: "LOGOUT", user_id });

		return res.status(200).json({ message: "Logged out successfuly." });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR", user_id});
		return res.status(500).json({ message: "Internal server error." });
	}
};