import type { Response, NextFunction } from "express"
import { logAudit } from "../utils/auditLogger.utils.js"
import type { JWTUserPayload } from "../types/auth.types.js"


export const requireAdmin = (req:any, res: Response, next: NextFunction) => {
    const {role, user_id} = req.user as JWTUserPayload
    if (role !== "admin") {
        logAudit({req, action: "ACCESS_DENIED", user_id})
        return res.status(403).json({message: "Only admins allowed!"})
    }

    next()
}