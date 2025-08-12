import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

const Dashboard = () => {
	const { user } = useAuthStore();
	useEffect(() => {
		if (!user) {
			console.warn("User belum login");
		}
	}, [user]);
	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold">Dashboard</h1>

			{user ? (
				<div className="mt-4">
					<p>
						<strong>Nama:</strong> {user.username}
					</p>
					<p>
						<strong>Email:</strong> {user.email}
					</p>
				</div>
			) : (
				<p className="mt-4 text-gray-500">Silakan login terlebih dahulu</p>
			)}
		</div>
	);
};
export default Dashboard;
