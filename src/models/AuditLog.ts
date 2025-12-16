import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const AuditLog = sequelize.define(
	"AuditLog",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		user_id: {
			type: DataTypes.UUID,
			allowNull: true,
		},
		action: {
			type: DataTypes.ENUM(
				"LOGIN",
				"FAILED_LOGIN",
				"LOGOUT",
				"SIGNUP",
				"PASSWORD_UPDATE",
				"ACCESS_DENIED",

				"PROFILE_VIEW",
				"PROFILE_UPDATE",

				"ADMIN_CREATE_USER",
				"ADMIN_UPDATE_USER",
				"ADMIN_DELETE_USER",
				"ADMIN_ASSIGN_ROLE",
				"ADMIN_REVOKE_ROLE",

				"RESOURCE_ACCESS",
				"RESOURCE_ACCESS_DENIED",

				"SYSTEM_ERROR",
				"RATE_LIMIT_BLOCK"
			),
			allowNull: false,
		},
		location: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		ip_address: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		browser: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		device: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	},
	{
		timestamps: true,
	}
);
