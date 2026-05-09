import { useEffect, useState } from 'react'
import { FaTrash, FaCheckCircle, FaRegCircle, FaSignOutAlt } from 'react-icons/fa'

import styles from './AdminPage.module.css'

const API_BASE = '/api/v1/admin'

export default function AdminPage() {
	const [adminEmail, setAdminEmail] = useState('')
	const [adminPassword, setAdminPassword] = useState('')
	const [creatingAdmin, setCreatingAdmin] = useState(false)
	const [stats, setStats] = useState(null)
	const [users, setUsers] = useState([])
	const [tasks, setTasks] = useState([])

	const [loading, setLoading] = useState(true)

	async function handleCreateAdmin(e) {
		e.preventDefault()

		try {
			setCreatingAdmin(true)

			const res = await fetch('/admin/create', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify({
					email: adminEmail,
					password: adminPassword,
				}),
			})

			const data = await res.json()

			if (!res.ok) {
				return alert(data.message || 'Failed to create admin.')
			}

			alert(data.message || 'Admin created successfully.')

			setAdminEmail('')
			setAdminPassword('')

			fetchData()
		} catch (err) {
			console.log(err)
			alert('Something went wrong.')
		} finally {
			setCreatingAdmin(false)
		}
	}

	async function fetchData() {
		try {
			setLoading(true)

			const [statsRes, usersRes, tasksRes] = await Promise.all([
				fetch(`${API_BASE}/stats`, {
					credentials: 'include',
				}),
				fetch(`${API_BASE}/users`, {
					credentials: 'include',
				}),
				fetch(`${API_BASE}/tasks`, {
					credentials: 'include',
				}),
			])

			const statsData = await statsRes.json()
			const usersData = await usersRes.json()
			const tasksData = await tasksRes.json()

			setStats(statsData)
			setUsers(usersData.users || [])
			setTasks(tasksData.tasks || [])
		} catch (err) {
			console.log(err)
			alert('Failed to load admin dashboard.')
		} finally {
			setLoading(false)
		}
	}

	async function handleDeleteTask(id) {
		const confirmDelete = confirm('Are you sure you want to delete this task?')

		if (!confirmDelete) return

		try {
			const res = await fetch(`${API_BASE}/tasks/${id}`, {
				method: 'DELETE',
				credentials: 'include',
			})

			const data = await res.json()

			if (!res.ok) {
				return alert(data.message || 'Failed to delete task.')
			}

			setTasks((prev) => prev.filter((task) => task._id !== id))
		} catch (err) {
			console.log(err)
			alert('Something went wrong.')
		}
	}

	useEffect(() => {
		fetchData()
	}, [])

	if (loading) {
		return (
			<div className={styles.container}>
				<div className={styles.card}>
					<h2>Loading Admin Dashboard...</h2>
				</div>
			</div>
		)
	}

	return (
		<div className={styles.container}>
			<div className={styles.wrapper}>
				<div className={styles.header}>
					<h1>Admin Dashboard</h1>

					<button
						className={styles.logoutButton}
						onClick={() => (window.location.href = '/logout')}
					>
						<FaSignOutAlt />
						Logout
					</button>
				</div>
				<div className={styles.section}>
					<h2>Create Admin</h2>

					<form className={styles.adminForm} onSubmit={handleCreateAdmin}>
						<input
							type="email"
							placeholder="Admin Email"
							value={adminEmail}
							onChange={(e) => setAdminEmail(e.target.value)}
							required
						/>

						<input
							type="password"
							placeholder="Password"
							value={adminPassword}
							onChange={(e) => setAdminPassword(e.target.value)}
							required
						/>

						<button type="submit" disabled={creatingAdmin}>
							{creatingAdmin ? 'Creating...' : 'Create Admin'}
						</button>
					</form>
				</div>
				<div className={styles.statsGrid}>
					<div className={styles.statCard}>
						<h3>Total Users</h3>
						<p>{stats?.totalUsers}</p>
					</div>

					<div className={styles.statCard}>
						<h3>Total Tasks</h3>
						<p>{stats?.totalTasks}</p>
					</div>

					<div className={styles.statCard}>
						<h3>Completed</h3>
						<p>{stats?.completedTasks}</p>
					</div>

					<div className={styles.statCard}>
						<h3>Pending</h3>
						<p>{stats?.pendingTasks}</p>
					</div>
				</div>

				<div className={styles.section}>
					<h2>Users</h2>

					<div className={styles.tableWrapper}>
						<table className={styles.table}>
							<thead>
								<tr>
									<th>Email</th>
									<th>Role</th>
									<th>Joined</th>
								</tr>
							</thead>

							<tbody>
								{users.map((user) => (
									<tr key={user._id}>
										<td>{user.email}</td>
										<td>{user.role}</td>
										<td>{new Date(user.createdAt).toLocaleDateString()}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				<div className={styles.section}>
					<h2>Tasks</h2>

					<div className={styles.tableWrapper}>
						<table className={styles.table}>
							<thead>
								<tr>
									<th>Task</th>
									<th>User</th>
									<th>Status</th>
									<th>Created</th>
									<th>Action</th>
								</tr>
							</thead>

							<tbody>
								{tasks.map((task) => (
									<tr key={task._id}>
										<td>{task.title}</td>

										<td>{task.user_id?.email}</td>

										<td>
											{task.completed ? (
												<FaCheckCircle className={styles.completedIcon} />
											) : (
												<FaRegCircle className={styles.pendingIcon} />
											)}
										</td>

										<td>{new Date(task.createdAt).toLocaleDateString()}</td>

										<td>
											<button
												className={styles.deleteButton}
												onClick={() => handleDeleteTask(task._id)}
											>
												<FaTrash />
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	)
}
