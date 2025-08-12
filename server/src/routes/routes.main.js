import express from "express";
import { login, register } from "../controller/auth.js";
import { verifyToken } from "../middleware/jwt.js";

const main = express.Router();

main.post("/register", register);
main.post("/login", login);
main.get("/check", verifyToken, (req, res) => {
	res.json({
		message: "Token valid",
		user: req.user,
	});
});
export default main;
