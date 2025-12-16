interface UserModel {
	id: string;
	name: string;
	email: string;
	role: "user" | "admin";
	status: "active" | "disabled" | "pending";
	password: string;
	lastLogin: Date;
	createdAt: Date;
}

interface AuditLogModel {
	id: string
	user_id: string
	action: string
}

interface RefreshTokenModel {
	id: string;
    user_id: string;
	token: string;
	expiresAt: Date;
	createdAt: Date;
}

export type { UserModel, RefreshTokenModel };
