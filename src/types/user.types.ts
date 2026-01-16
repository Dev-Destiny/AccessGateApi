interface UserSchema {
	id: string;
	name: string;
	email: string;
	role: "user" | "admin";
	status: "active" | "disabled" | "pending";
	password: string;
	lastLogin: Date;
	createdAt: Date;
}

interface AuditLogSchema {
	id: string;
	user_id: string;
	action: string;
	location: string;
	ip_address: string;
	browser: string;
	device: string;
	createdAt: Date;
	updatedAt: Date;
}

interface RefreshTokenSchema {
	id: string;
	user_id: string;
	token: string;
	expiresAt: Date;
	createdAt: Date;
}

export type { UserSchema, RefreshTokenSchema, AuditLogSchema };
