import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";
import bcrypt from "bcrypt";

export const User = sequelize.define(
	"User",
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
			unique: true,
		},
		role: {
			type: DataTypes.ENUM("admin", "user"),
			allowNull: false,
		},
		status: {
			type: DataTypes.ENUM("active", "disabled", "pending"),
			defaultValue: "active",
			allowNull: false
		},
		password: {
			type: DataTypes.STRING,
			allowNull: false,
			set(value: string) {
				const hashedPassword = bcrypt.hashSync(value, 10);
				this.setDataValue("password", hashedPassword);
			},
		},
		lastLogin: {
			type: DataTypes.DATE,
			allowNull: true
		}
	},
	{
		timestamps: true,
	}
);
