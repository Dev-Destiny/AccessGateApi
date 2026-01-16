import type { Request, Response } from "express";
import { logAudit } from "../utils/auditLogger.utils.js";
import { User } from "../models/User.js";
import type { JWTUserPayload } from "../types/auth.types.js";
import type { AuditLogSchema, UserSchema } from "../types/user.types.js";
import { AuditLog } from "../models/AuditLog.js";

const getUsers = async (req: Request, res: Response) => {
	try {
		//@ts-ignore
		const { user_id } = req.user as JWTUserPayload;
		const users = await User.findAll();
		if (!users) {
			return res.status(404).json({ message: "No users found." });
		}
		const usersData = users.map((user) => {
			const data = user.toJSON() as UserSchema;
			return { ...data, password: undefined };
		});

		await logAudit({ req, action: "RESOURCE_ACCESS", user_id });
		res.status(200).json({
			message: "Users fetched successfully.",
			data: usersData,
		});
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};
const getUser = async (req: Request, res: Response) => {
	try {
		// @ts-ignore
		const { user_id } = req.user as JWTUserPayload;
		const id = req.params.id;
		const user = await User.findByPk(id);
		if (!user) {
			return res.status(404).json({ message: "User not found." });
		}

		const { password: _, ...userData } = user.toJSON() as UserSchema;

		await logAudit({ req, action: "RESOURCE_ACCESS", user_id });
		return res
			.status(200)
			.json({ message: "User obtained successfuly", data: userData });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};
const editUser = async (req: Request, res: Response) => {
	try {
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};
const deleteUser = async (req: Request, res: Response) => {
	try {
		// @ts-ignore
		const { user_id } = req.user as JWTUserPayload;
		const id = req.params.id;
		const user = await User.findByPk(id);
		if (!user) {
			return res.status(404).json({ message: "User not found." });
		}

		await user.destroy();
		await logAudit({ req, action: "ADMIN_DELETE_USER", user_id });

		return res.status(200).json({ message: "User deleted successfully." });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};
const getFullAuditLogs = async (req: Request, res: Response) => {
	try {
		// @ts-ignore
		const { user_id } = req.user as JWTUserPayload;
		const logs = await AuditLog.findAll();
		const logsData = logs.map((log) => log.toJSON()) as AuditLogSchema[];

		await logAudit({ req, action: "RESOURCE_ACCESS", user_id });
		return res
			.status(200)
			.json({
				message: "Audit logs fetched successfully.",
				data: logsData,
			});
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};
const getAuditLog = async (req: Request, res: Response) => {
	try {
		// @ts-ignore
		const { user_id } = req.user as JWTUserPayload;
		const id = req.params.id;
		const auditLog = await AuditLog.findByPk(id);
		if (!auditLog) {
			return res.status(404).json({ message: "Audit-log not found." });
		}

		const data = auditLog.toJSON() as AuditLogSchema;
		await logAudit({ req, action: "RESOURCE_ACCESS", user_id });
		return res
			.status(200)
			.json({ message: "Audit-log obtained successfuly", data: data });
	} catch (error) {
		await logAudit({ req, action: "SYSTEM_ERROR" });
		return res.status(500).json({ message: "Internal server error." });
	}
};

export {
	getUsers,
	getUser,
	editUser,
	deleteUser,
	getFullAuditLogs,
	getAuditLog,
};
