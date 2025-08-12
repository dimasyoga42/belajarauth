// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.js";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }) {
	const { isAuthenticated, checkAuth } = useAuthStore();
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const verify = async () => {
			await checkAuth();
			setLoading(false);
		};
		verify();
	}, [checkAuth]);

	if (loading) return <div>Loading...</div>;
	if (!isAuthenticated) return <Navigate to="/" replace />;

	return children;
}
