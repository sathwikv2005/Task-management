import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './SignUpPage.module.css'
import { useAuth } from '../context/AuthContext'

export default function SignUpPage() {
	const navigate = useNavigate()
	const { checkAuth } = useAuth()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')

	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleSignUp(e) {
		e.preventDefault()

		try {
			setLoading(true)
			setError('')

			if (password !== confirmPassword) {
				setError('Passwords do not match')
				return
			}

			const response = await fetch('/user/create', {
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
				if (data.errors?.length > 0) {
					setError(data.errors.map((err) => err.msg).join('\n'))
				} else {
					setError(data.message || 'Failed to create account')
				}
				return
			}

			await checkAuth()
			navigate('/dashboard')
		} catch (err) {
			console.error(err)
			setError('Something went wrong')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<div className={styles.header}>
					<p className={styles.badge}>CREATE ACCOUNT</p>

					<h1 className={styles.title}>Sign Up</h1>

					<p className={styles.subtitle}>Create your account to continue</p>
				</div>

				<form className={styles.form} onSubmit={handleSignUp}>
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

					<input
						type="password"
						placeholder="Confirm Password"
						className={styles.input}
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
						required
					/>

					{error && <p className={styles.error}>{error}</p>}

					<button type="submit" className={styles.button} disabled={loading}>
						{loading ? 'Creating Account...' : 'Create Account'}
					</button>
				</form>

				<div className={styles.footer}>
					<Link to="/login" className={styles.switchButton}>
						Already have an account? Login
					</Link>
				</div>
			</div>
		</div>
	)
}
