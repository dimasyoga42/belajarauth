import { create } from "zustand";

const API_URL = "http://localhost:3050/api"; // ganti sesuai backend kamu

// Helper untuk parsing JSON dengan aman
const tryParseJSON = async (res) => {
	try {
		return await res.json();
	} catch {
		return null; // kalau bukan JSON
	}
};

export const useAuthStore = create((set) => ({
	isAuthenticated: false,
	user: null,
	setUser: (user) => set({ user }),

	login: async (email, password) => {
		const res = await fetch(`${API_URL}/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "include", 
			body: JSON.stringify({ email, password }),
		});

		const data = await tryParseJSON(res);

		if (res.ok && data) {
			set({ isAuthenticated: true, user: data.user });
			return true;
		} else {
			throw new Error(data?.message || "Login gagal");
		}
	},

	logout: async () => {
		await fetch(`${API_URL}/logout`, {
			method: "POST",
			credentials: "include",
		});
		set({ isAuthenticated: false, user: null });
	},

	checkAuth: async () => {
		const res = await fetch(`${API_URL}/check`, {
			credentials: "include",
		});

		const data = await tryParseJSON(res);

		if (res.ok && data) {
			set({ isAuthenticated: true, user: data.user });
		} else {
			set({ isAuthenticated: false, user: null });
		}
	},
}));
