import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/DB.js";
import cookieParser from "cookie-parser";
import userRouter from "./Routes/user.routes.js";
import sessionRouter from "./Routes/session.routes.js";
import questionRoute from "./Routes/question.route.js";
import cors from "cors";

dotenv.config();

const app = express();

// For deployment: Use env variable for allowed origin
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // Should be set in Render dashboard
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/user", userRouter);
app.use("/api/v1/session", sessionRouter);
app.use("/api/v1/question", questionRoute);

// Remove serving static React files if deploying frontend separately

const port = process.env.PORT || 5000;
app.listen(port, async () => {
  await connectDB();
  console.log(`server started on port ${port}`);
});
