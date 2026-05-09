const Task = require('../../schema/taskSchema')

async function getTasks(req, res) {
	try {
		const { id } = req.user
		const tasks = await Task.find({ user_id: id }).sort({
			createdAt: -1,
		})
		return res.status(200).json({ tasks })
	} catch (err) {
		console.error('[api/v1/getTasks]', err)
		return res.status(500).json({ message: 'Internal server error.' })
	}
}

async function createTask(req, res) {
	try {
		const { title, description } = req.body
		if (!title?.trim()) return res.status(400).json({ message: 'title is required.' })
		const { id } = req.user

		const task = await Task.create({
			title,
			description,
			user_id: id,
		})

		return res.status(201).json({ task })
	} catch (err) {
		console.error('[api/v1/createTasks]', err)
		return res.status(500).json({ message: 'Internal server error.' })
	}
}

async function updateTask(req, res) {
	try {
		const { title, description, completed } = req.body
		const { id: _id } = req.params
		if (!title?.trim()) return res.status(400).json({ message: 'title is required.' })
		const { id } = req.user

		const task = await Task.findOneAndUpdate(
			{
				_id,
				user_id: id,
			},
			{
				title: title.trim(),
				description,
				completed: !!completed,
			},
			{
				new: true,
			},
		)

		if (!task) {
			return res.status(404).json({
				message: 'Task not found.',
			})
		}

		return res.status(200).json({ task })
	} catch (err) {
		console.error('[api/v1/updateTasks]', err)
		return res.status(500).json({ message: 'Internal server error.' })
	}
}

async function deleteTask(req, res) {
	try {
		const { id: _id } = req.params
		const { id } = req.user

		const task = await Task.findOneAndDelete({ _id, user_id: id })

		if (!task) {
			return res.status(404).json({
				message: 'Task not found.',
			})
		}
		return res.status(200).json({
			message: 'Task deleted successfully.',
		})
	} catch (err) {
		console.error('[api/v1/deleteTasks]', err)
		return res.status(500).json({ message: 'Internal server error.' })
	}
}

module.exports = {
	getTasks,
	createTask,
	updateTask,
	deleteTask,
}
