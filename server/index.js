import express from "express";
import dotenv from "dotenv";
import main from "./src/routes/routes.main.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cookieParser());
app.use(express.json());

// Konfigurasi CORS agar cookie bisa dikirim ke frontend
app.use(
	cors({
		origin: "http://localhost:5173", // Ganti dengan URL React kamu
		credentials: true,
	})
);

app.use("/api", main);

app.listen(3050, () => console.log("server online"));
