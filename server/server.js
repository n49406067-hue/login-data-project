import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";

dotenv.config({ path: "./server/.env" });

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/user", dataRoutes);


app.get("/",(req, res) => {
    res.send("Login & Data Fetch Backend Working!");

});

app.use("/api/auth",authRoutes);

mongoose
.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");

    app.listen(5000,() => {
        console.log("Server running on port 5000");
    });
})
.catch((err) => {
    console.log("MongoDB Error:",err);
});
