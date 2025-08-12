import bcrypt from "bcryptjs";
import { supabase } from "../lib/db.js";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
export const register = async (req, res) => {
	try {
		const { username, email, password } = req.body;
		if (!username || !email || !password) {
			return res.status(400).json({
				message: "Tolong isi semua kolom yang ada!",
			});
		}
		const { data: existingUser, error: getUserError } = await supabase
			.from("user")
			.select("*")
			.eq("email", email)
			.single();

		if (getUserError && getUserError.code !== "PGRST116") {
			return res.status(500).json({
				message: "Gagal mengecek user",
				error: getUserError.message,
			});
		}

		if (existingUser) {
			return res.status(403).json({
				message: "Email sudah terdaftar!",
			});
		}
		const hashPassword = await bcrypt.hash(password, 10);
		const { error: insertError } = await supabase.from("user").insert([
			{
				username,
				email,
				password: hashPassword,
			},
		]);

		if (insertError) {
			return res.status(500).json({
				message: "Gagal mendaftarkan user",
				error: insertError.message,
			});
		}

		res.status(201).json({
			message: "Registrasi berhasil!",
		});
	} catch (err) {
		res.status(500).json({
			message: "Terjadi kesalahan server",
			error: err.message,
		});
	}
};

export const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({
				message: "Tolong isi email dan password!",
			});
		}
		const { data: user, error: userError } = await supabase
			.from("user")
			.select("*")
			.eq("email", email)
			.single();
		if (userError && userError.code === "PGRST116") {
			return res.status(401).json({
				message: "Email atau password salah!",
			});
		} else if (userError) {
			return res.status(500).json({
				message: "Gagal mengambil data user",
				error: userError.message,
			});
		}

		const validPassword = await bcrypt.compare(password, user.password);
		if (!validPassword) {
			return res.status(401).json({
				message: "Email atau password salah!",
			});
		}

		// Generate JWT
		const token = jwt.sign(
			{ id: user.id, email: user.email, username: user.username },
			process.env.JWT_SECRET,
			{ expiresIn: "1h" }
		);
		res.cookie("token", token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "strict",
			maxAge: 60 * 60 * 1000, // 1 jam
		});
		// Kirim response
		res.status(200).json({
			message: "Login berhasil!",
			token,
			user: {
				id: user.id,
				username: user.username,
				email: user.email,
			},
		});
	} catch (err) {
		res.status(500).json({
			message: "Terjadi kesalahan server",
			error: err.message,
		});
	}
};
