import type { Request, Response } from "express";
import { User } from "../models/User.js";
import type { JWTUserPayload } from "../types/auth.types.js";
import type { UserModel } from "../types/user.types.js";
import { logAudit } from "../utils/auditLogger.utils.js";
import bcrypt from "bcrypt";
import { RefreshTokens } from "../models/RefreshToken.js";

const getProfile = async (req: Request, res: Response) => {
	// @ts-ignore
	const { email, role, user_id } = req.user as JWTUserPayload;
	try {
		const user = await User.findByPk(user_id);

		if (!user) {
			return res.status(404).json({ message: "User does not exist!" });
		}

		const { name, status, lastLogin, createdAt } =
			user.toJSON() as UserModel;

		const profileDetails = {
			name,
			email,
			status,
			role,
			lastLogin,
			createdAt,
		};

		await logAudit({ req, action: "PROFILE_VIEW", user_id });
		return res
			.status(200)
			.json({ message: "Profile details recieved", profileDetails });
	} catch (error) {
		logAudit({ req, action: "SYSTEM_ERROR", user_id });
		return res.status(500).json({ message: "Internal server error!" });
	}
};

const updateProfile = async (req: Request, res: Response) => {
	const { newName } = req.body;
	// @ts-ignore
	const { user_id } = req.user as JWTUserPayload;

	try {
		const user = await User.findByPk(user_id);
		if (!user) {
			return res.status(404).json({ message: "User does not exist!" });
		}
		await user.update({ name: newName.trim() });
		await logAudit({ req, action: "PROFILE_UPDATE", user_id });

		return res
			.status(200)
			.json({ message: "Profile updated successfully!" });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR", user_id });
		return res.status(500).json({ message: "Internal server error." });
	}
};

const getMyAuditLogs = (req: Request, res: Response) => {};

const updatePassword = async (req: Request, res: Response) => {
	const { oldPassword, newPassword } = req.body;
	// @ts-ignore
	const { user_id } = req.user as JWTUserPayload;
	try {
		const user = await User.findByPk(user_id);
		if (!user) {
			return res.status(404).json({ message: "User does not exist!" });
		}

		const { password } = user.toJSON();
		const isValidPassword = await bcrypt.compare(oldPassword, password);
		if (!isValidPassword) {
			return res.status(401).json({ message: "Invalid Password" });
		}

		await user.update({ password: newPassword });
		logAudit({ req, action: "PASSWORD_UPDATE", user_id });

		return res
			.status(200)
			.json({ message: "Password updated successfully!" });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR", user_id });
		return res.status(500).json({ message: "Internal server error." });
	}
};

const logout = async (req: Request, res: Response) => {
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

export { getProfile, getMyAuditLogs, updatePassword, updateProfile, logout };
