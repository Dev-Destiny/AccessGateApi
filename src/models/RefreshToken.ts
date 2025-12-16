import { DataTypes, UUIDV4 } from "sequelize";
import { sequelize } from "../config/db.js";

export const RefreshTokens = sequelize.define(
	"RefreshTokens",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: UUIDV4,
			primaryKey: true,
		},
		user_id: {
			type: DataTypes.UUID,
			allowNull: false,
		},
		token: {
			type: DataTypes.STRING,
			allowNull: false,
			unique: true,
		},
		expiresAt: {
			type: DataTypes.DATE,
			allowNull: false,
		},
	},
	{
		timestamps: true,
	}
);
