import { sequelize } from "../config/db.js";
import { AuditLog } from "./AuditLog.js";
import { RefreshTokens } from "./RefreshToken.js";
import { User } from "./User.js";


User.hasMany(AuditLog, {
    foreignKey: "user_id",
    as: "auditLogs"
})

AuditLog.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});

User.hasMany(RefreshTokens, {
    foreignKey: "user_id",
    as: "refreshtokens"
})

RefreshTokens.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
})

export const syncModels = async () => {
    try {
        await sequelize.sync({force: false})
        console.log("All models synced successfuly.")
    } catch (error) {
        console.log("Error syncing models", error)
    }
} 

