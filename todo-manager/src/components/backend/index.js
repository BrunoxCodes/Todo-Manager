import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import "dotenv/config";
import { con } from "./src/db/connection.js";
import taskRoutes from "./src/routes/taskRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";

const app = express();
const PORT = process.env.SERVER_PORT;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/task",taskRoutes);
app.use("/user",authRoutes);

const Runserver = async() => {
    try {
        await con();
        app.listen( PORT, () => {
            console.log(`App running on port => ${PORT}`);
        })
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

Runserver();