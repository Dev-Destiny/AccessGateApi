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


app.use("/api", authRouter);
app.use("/api/users", authenticateToken, userRoute)
app.use("/api/admin", authenticateToken, requireAdmin, adminRoute)

app.listen(port, () => {
	console.log(`Server running on port ${port}...`);
});
