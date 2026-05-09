import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './LogoutPage.module.css'

export default function LogOutPage() {
	const navigate = useNavigate()

	useEffect(() => {
		async function logout() {
			try {
				await fetch('/user/logout', {
					credentials: 'include',
				})
			} catch (err) {
				console.error(err)
			} finally {
				setTimeout(() => {
					navigate('/login', { replace: true })
				}, 1200)
			}
		}

		logout()
	}, [navigate])

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<div className={styles.spinner}></div>

				<div className={styles.header}>
					<div className={styles.badge}>SECURE SESSION</div>

					<h1 className={styles.title}>Logging Out</h1>

					<p className={styles.subtitle}>You are being securely logged out...</p>
				</div>
			</div>
		</div>
	)
}
