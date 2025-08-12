import { useState } from "react";
import reactLogo from "./assets/react.svg";
///import viteLogo from '/vite.svg'
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./page/login.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Dashboard from "./page/dashboard.jsx";
function App() {
	return (
		<>
			<div>
				<Router>
					<Routes>
						<Route path="/" element={<Login />} />
						<Route
							path="/dashboard"
							element={
								<ProtectedRoute>
									<Dashboard />
								</ProtectedRoute>
							}
						/>
					</Routes>
				</Router>
			</div>
		</>
	);
}

export default App;
