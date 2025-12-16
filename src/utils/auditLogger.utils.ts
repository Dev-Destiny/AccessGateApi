import { UAParser } from "ua-parser-js";
import { AuditLog } from "../models/AuditLog.js";
import type { Request } from "express";
import geoip from "geoip-lite";

interface LogAuditParams {
	req: any;
	action:
		| "LOGIN"
		| "FAILED_LOGIN"
		| "LOGOUT"
		| "SIGNUP"
		| "PASSWORD_UPDATE"
		| "ACCESS_DENIED"
		| "PROFILE_VIEW"
		| "PROFILE_UPDATE"
		| "ADMIN_CREATE_USER"
		| "ADMIN_UPDATE_USER"
		| "ADMIN_DELETE_USER"
		| "ADMIN_ASSIGN_ROLE"
		| "ADMIN_REVOKE_ROLE"
		| "RESOURCE_ACCESS"
		| "RESOURCE_ACCESS_DENIED"
		| "SYSTEM_ERROR"
		| "RATE_LIMIT_BLOCK";
	user_id?: string | null;
}

export const logAudit = async ({
	req,
	action,
	user_id = null,
}: LogAuditParams) => {
	const parser = new UAParser(req.headers["user-agent"]);
	const browser = parser.getBrowser().name || "unknown";
	const device = parser.getDevice().type || "desktop";
	const ip_address = req.ip;
	const geo = geoip.lookup(ip_address);

	await AuditLog.create({
		user_id,
		action,
		browser,
		location: geo ? geo.country : "unknown",
		ip_address,
		device,
	});
};
