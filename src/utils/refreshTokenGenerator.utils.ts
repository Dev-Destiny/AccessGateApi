import crypto from "crypto";
import { RefreshTokens } from "../models/RefreshToken.js";

export const generateRefreshToken = async (user_id: string) => {
	try {
		const token = crypto.randomBytes(40).toString("hex");
		const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

		await RefreshTokens.create({ user_id, token, expiresAt });
		return token;
	} catch (error) {
        throw new Error(error as string)
    }
};
