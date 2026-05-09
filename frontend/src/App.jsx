import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import './App.css'

import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import DashboardPage from './pages/DashboardPage'
import AdminPage from './pages/AdminPage'
import LogoutPage from './pages/LogoutPage'

import AdminRoute from './routes/AdminRoute'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/dashboard" replace />} />

				<Route path="/login" element={<LoginPage />} />
				<Route path="/login/admin" element={<LoginPage isAdmin />} />
				<Route path="/logout" element={<LogoutPage />} />
				<Route path="/signup" element={<SignUpPage />} />

				<Route
					path="/dashboard"
					element={
						<ProtectedRoute>
							<DashboardPage />
						</ProtectedRoute>
					}
				/>

				<Route
					path="/dashboard/admin"
					element={
						<AdminRoute>
							<AdminPage />
						</AdminRoute>
					}
				/>

				<Route path="*" element={<Navigate to="/dashboard" replace />} />
			</Routes>
		</BrowserRouter>
	)
}

export default App
