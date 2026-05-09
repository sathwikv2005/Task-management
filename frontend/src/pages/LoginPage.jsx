import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './LoginPage.module.css'

export default function LoginPage({ isAdmin = false }) {
	const navigate = useNavigate()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')

	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleLogin(e) {
		e.preventDefault()

		try {
			setLoading(true)
			setError('')

			const response = await fetch('/user/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify({
					email,
					password,
				}),
			})

			const data = await response.json()

			if (!response.ok) {
				setError(data.message || 'Login failed')
				return
			}

			if (isAdmin && data.user.role !== 'admin') {
				setError('You are not an admin')
				return
			}

			if (isAdmin && data.user.role === 'admin') {
				navigate('/dashboard/admin')
			} else {
				navigate('/dashboard')
			}
		} catch (err) {
			console.error(err)
			setError('Something went wrong')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className={`${styles.container} ${isAdmin ? styles.adminContainer : ''}`}>
			<div className={styles.card}>
				<div className={styles.header}>
					<p className={styles.badge}>{isAdmin ? 'ADMIN PORTAL' : 'USER PORTAL'}</p>

					<h1 className={styles.title}>{isAdmin ? 'Admin Login' : 'Welcome Back'}</h1>

					<p className={styles.subtitle}>
						{isAdmin
							? 'Login with administrator credentials'
							: 'Login to continue to your dashboard'}
					</p>
				</div>

				<form className={styles.form} onSubmit={handleLogin}>
					<input
						type="email"
						placeholder="Email"
						className={styles.input}
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>

					<input
						type="password"
						placeholder="Password"
						className={styles.input}
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
					/>

					{error && <p className={styles.error}>{error}</p>}

					<button
						type="submit"
						className={`${styles.button} ${isAdmin ? styles.adminButton : ''}`}
						disabled={loading}
					>
						{loading ? 'Logging in...' : isAdmin ? 'Login as Admin' : 'Login'}
					</button>
				</form>

				<div className={styles.footer}>
					{!isAdmin ? (
						<>
							<Link to="/signup" className={styles.secondaryButton}>
								Create Account
							</Link>

							<Link to="/login/admin" className={styles.switchButton}>
								Admin Login →
							</Link>
						</>
					) : (
						<Link to="/login" className={styles.switchButton}>
							← Back to User Login
						</Link>
					)}
				</div>
			</div>
		</div>
	)
}
