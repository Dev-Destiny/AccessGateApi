import { Router } from "express";
import {
	getProfile,
	getMyAuditLogs,
	updatePassword,
	updateProfile,
} from "../controllers/user.controller.js";

const userRoute = Router();

userRoute.get("/me", getProfile);
userRoute.get("/activity", getMyAuditLogs);
userRoute.patch("/update-profile", updateProfile);
userRoute.patch("/update-password", updatePassword);

export default userRoute;

/*

1. GET /me

Returns the logged-in user’s profile.

2. GET /activity

Returns the user’s own audit logs.
Useful for transparency: “where has my account been used?”

3. PATCH /update-profile

Allow user to update safe fields (name, email — if you permit it).

4. PATCH /update-password

Change password → must verify old password → log action.


*/
