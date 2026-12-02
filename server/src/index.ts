import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.config.js";
import router from "./router/probleRouter.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use('/',router);
const port = process.env.PORT || 5000;

app.listen(port,()=>{
    connectDB();
    console.log(`server started on ${port}`);
})