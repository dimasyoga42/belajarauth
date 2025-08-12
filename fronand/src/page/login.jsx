// src/pages/Login.jsx
import { useState } from "react";
import { useAuthStore } from "../store/authStore.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const login = useAuthStore((state) => state.login);
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await login(email, password);
			navigate("/dashboard");
		} catch (err) {
			setError(err.message);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
			<div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
				<h1 className="text-3xl font-bold text-center text-gray-800">Login</h1>
				<p className="text-center text-gray-500 mt-2">Masuk ke akun Anda</p>

				{error && <div className="bg-red-100 text-red-600 p-2 rounded mt-4 text-sm">{error}</div>}

				<form className="mt-6 space-y-4" onSubmit={handleSubmit}>
					<div>
						<label className="block text-sm font-medium text-gray-700">Email</label>
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
							placeholder="you@example.com"
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700">Password</label>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
							placeholder="••••••••"
							required
						/>
					</div>

					<button
						type="submit"
						className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-600 transition-all"
					>
						Masuk
					</button>
				</form>

				<div className="mt-6 text-center">
					<p className="text-sm text-gray-500">
						Belum punya akun?{" "}
						<a href="/register" className="text-blue-500 hover:underline">
							Daftar
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
