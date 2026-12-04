import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import { connectDB } from "./config/db.js";
import habitRoutes from "./routes/habits.js";
dotenv.config();

const PORT = process.env.PORT || 8000;

const app = express();

app.use(express.json());

app.use("/api/users", authRoutes);
app.use("/api/habits", habitRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
  });
});
