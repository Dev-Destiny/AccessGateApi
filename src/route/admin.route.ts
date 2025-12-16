import { Router } from "express";
import { getUsers, getUser, editUser, deleteUser, getFullAuditLogs, getAuditLog } from "../controllers/admin.controller.js";

const adminRoute = Router()

adminRoute.get("/users",  getUsers)
adminRoute.get("/users/:id", getUser)
adminRoute.patch("/users/id", editUser)
adminRoute.delete("/users/:id", deleteUser)
adminRoute.get("/audit-logs", getFullAuditLogs)
adminRoute.get("/audit-logs/:id", getAuditLog)


export default adminRoute





/*

1. GET /users

List all users.

2. GET /users/:id

Get details for a specific user.

3. PATCH /users/:id

Admin-edit user role or status (e.g., disable account).

4. DELETE /users/:id

Admin removes a user.

5. GET /audit-logs

Full system-wide audit logs.

*/