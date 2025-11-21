import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import envConfig from "./config/env.config.js";
import connectDB from "./config/db.config.js";
import authRouter from "./routes/auth.route.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: envConfig.CORS_ORIGIN,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
  })
);
// Connect to MongoDB
await connectDB();

// Start the server
const PORT = envConfig.PORT;
app.use("/api/auth", authRouter);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
//Global Error Handler
app.use((req, res, err, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});
