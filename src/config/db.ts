import { Sequelize } from "sequelize";
import { config } from "dotenv";
config();


const sequelize = new Sequelize(
    process.env.DATABASE_NAME as string,
    process.env.DATABASE_USERNAME as string,
    process.env.DATABASE_PASSWORD as string,
    {
        host: process.env.DATABASE_HOST || "localhost",
        port: Number(process.env.DATABASE_PORT),
        logging: false,
        dialect: "postgres",
    }
)

const connectDB = async () => {
    try {
        await sequelize.authenticate()
        console.log("Database connected successfully.")
    }
    catch (error) {
        console.error("Unable to connect to the database:", error);
    }
}

export { sequelize, connectDB };