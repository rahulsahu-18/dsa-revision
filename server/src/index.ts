import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.config.js";
import router from "./router/probleRouter.js";
import cors from "cors";
dotenv.config();

const app = express();
app.use(
  cors({
    origin: [
      "https://dsa-revision-tawny.vercel.app",
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use('/api/problems/',router);
const port = process.env.PORT || 5000;

app.listen(port,async ()=>{
    await connectDB();
    console.log(`server started on ${port}`);
})