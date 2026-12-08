
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import { connectDB } from "./config/db.js";
import habitRoutes from "./routes/habits.js";

dotenv.config();

const PORT = process.env.PORT || 8000;
const app = express();

// CORS configuration
app.use((req, res, next) => {
    const allowedOrigins = [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ];

    const origin = req.headers.origin;

    if (allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

app.use("/api/users", authRoutes);
app.use("/api/habits", habitRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started at port ${PORT}`);
    });
});
