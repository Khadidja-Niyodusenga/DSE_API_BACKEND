import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authorRoute from "./routes/authorRoute.js";
import categoriesRoute from "./routes/categoriesRoute.js";
import tagRoute from "./routes/tagRoute.js";
import postRoute from "./routes/postRoute.js";
const app=express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use("/api/accessAuthor",authorRoute);
app.use("/api/accessCategory",categoriesRoute);
app.use("/api/accessTag",tagRoute);
app.use("/api/accessPost",postRoute);
app.listen(3000,()=>console.log(`server is running on port:3000`));


