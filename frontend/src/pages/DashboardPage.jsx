import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
	FaTrash,
	FaEdit,
	FaCheckCircle,
	FaRegCircle,
	FaSave,
	FaTimes,
	FaSignOutAlt,
} from 'react-icons/fa'
import styles from './DashboardPage.module.css'

export default function DashboardPage() {
	const navigate = useNavigate()

	const [tasks, setTasks] = useState([])
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [loading, setLoading] = useState(false)

	const [editingTask, setEditingTask] = useState(null)
	const [editTitle, setEditTitle] = useState('')
	const [editDescription, setEditDescription] = useState('')

	async function fetchTasks() {
		try {
			const res = await fetch('/api/v1/tasks', {
				credentials: 'include',
			})

			const data = await res.json()

			if (res.ok) {
				setTasks(data.tasks || [])
			}
		} catch (err) {
			console.log(err)
		}
	}

	useEffect(() => {
		fetchTasks()
	}, [])

	async function handleCreateTask(e) {
		e.preventDefault()

		if (!title.trim()) return

		try {
			setLoading(true)

			const res = await fetch('/api/v1/tasks', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify({
					title,
					description,
				}),
			})

			const data = await res.json()

			if (!res.ok) {
				alert(data.message || 'Failed to create task')
				return
			}

			setTasks((prev) => [data.task, ...prev])

			setTitle('')
			setDescription('')
		} catch (err) {
			console.log(err)
		} finally {
			setLoading(false)
		}
	}

	async function handleDelete(id) {
		try {
			const res = await fetch(`/api/v1/tasks/${id}`, {
				method: 'DELETE',
				credentials: 'include',
			})

			if (!res.ok) {
				alert('Failed to delete task')
				return
			}

			setTasks((prev) => prev.filter((task) => task._id !== id))
		} catch (err) {
			console.log(err)
		}
	}

	function startEdit(task) {
		setEditingTask(task._id)
		setEditTitle(task.title)
		setEditDescription(task.description || '')
	}

	function cancelEdit() {
		setEditingTask(null)
		setEditTitle('')
		setEditDescription('')
	}

	async function saveEdit(id) {
		try {
			const res = await fetch(`/api/v1/tasks/${id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify({
					title: editTitle,
					description: editDescription,
				}),
			})

			const data = await res.json()

			if (!res.ok) {
				alert(data.message || 'Failed to update task')
				return
			}

			setTasks((prev) => prev.map((task) => (task._id === id ? data.task : task)))

			cancelEdit()
		} catch (err) {
			console.log(err)
		}
	}

	async function markCompleted(task) {
		try {
			const res = await fetch(`/api/v1/tasks/${task._id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify({
					title: task.title,
					description: task.description,
					completed: !task.completed,
				}),
			})

			const data = await res.json()

			if (!res.ok) {
				alert(data.message || 'Failed to update task')
				return
			}

			setTasks((prev) => prev.map((t) => (t._id === task._id ? data.task : t)))
		} catch (err) {
			console.log(err)
		}
	}

	return (
		<div className={styles.container}>
			<div className={styles.dashboard}>
				<div className={styles.header}>
					<h1>User Dashboard</h1>
					<button className={styles.logoutBtn} onClick={() => navigate('/logout')}>
						<FaSignOutAlt />
						<span>Logout</span>
					</button>
				</div>

				<form className={styles.taskForm} onSubmit={handleCreateTask}>
					<input
						type="text"
						placeholder="Enter task title"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						required
					/>

					<textarea
						placeholder="Enter task description"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						rows={4}
					/>

					<button type="submit" disabled={loading}>
						{loading ? 'Creating...' : 'Create Task'}
					</button>
				</form>

				<div className={styles.taskList}>
					{tasks.length === 0 ? (
						<div className={styles.empty}>No tasks available</div>
					) : (
						tasks.map((task) => (
							<div
								key={task._id}
								className={`${styles.taskCard} ${task.completed ? styles.completed : ''}`}
							>
								{editingTask === task._id ? (
									<>
										<div className={styles.editSection}>
											<input
												type="text"
												value={editTitle}
												onChange={(e) => setEditTitle(e.target.value)}
											/>

											<textarea
												rows={3}
												value={editDescription}
												onChange={(e) => setEditDescription(e.target.value)}
											/>
										</div>

										<div className={styles.actions}>
											<button className={styles.saveBtn} onClick={() => saveEdit(task._id)}>
												<FaSave />
											</button>

											<button className={styles.cancelBtn} onClick={cancelEdit}>
												<FaTimes />
											</button>
										</div>
									</>
								) : (
									<>
										<div className={styles.taskContent}>
											<h3>{task.title}</h3>

											{task.description && <p>{task.description}</p>}
										</div>

										<div className={styles.actions}>
											<button className={styles.completeBtn} onClick={() => markCompleted(task)}>
												{!task.completed ? <FaCheckCircle /> : <FaRegCircle />}
											</button>

											<button className={styles.editBtn} onClick={() => startEdit(task)}>
												<FaEdit />
											</button>

											<button className={styles.deleteBtn} onClick={() => handleDelete(task._id)}>
												<FaTrash />
											</button>
										</div>
									</>
								)}
							</div>
						))
					)}
				</div>
			</div>
		</div>
	)
}
