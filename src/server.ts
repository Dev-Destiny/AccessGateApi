import { config } from "dotenv";
import cors from "cors";
import morgan from "morgan"
import express from "express";
import cookieParser from "cookie-parser"
import authRouter from "./route/auth.route.js";
import { connectDB } from "./config/db.js";
import { syncModels } from "./models/index.js";
import userRoute from "./route/user.route.js";
import adminRoute from "./route/admin.route.js";
import { requireAdmin } from "./middleware/adminMiddleware.js";
import { authenticateToken } from "./middleware/authMiddleware.js";
import { User } from "./models/User.js";
config();
const app = express();
const port = process.env.PORT || 6000;

app.use(
	cors({
		methods: ["GET", "POST", "PATCH", "DELETE"],
		credentials: true,
	})
);
app.use(morgan("dev"))
app.use(express.json());
app.use(cookieParser())
connectDB();
syncModels()

await User.create({name: "Admin", email: "admin@gmail.com", password: "Admin@123", role: "admin"}).catch(()=>{}) // create default admin if not exists


app.use("/api", authRouter);
app.use("/api/users", authenticateToken, userRoute)
app.use("/api/admin", authenticateToken, requireAdmin, adminRoute)

app.listen(port, () => {
	console.log(`Server running on port ${port}...`);
});
