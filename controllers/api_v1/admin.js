const Task = require('../../schema/taskSchema')
const User = require('../../schema/userSchema')

async function getUsers(req, res) {
	try {
		const page = Number(req.query.page) || 1
		const limit = 20
		const skip = (page - 1) * limit

		const users = await User.find().select('-password').skip(skip).limit(limit)

		return res.status(200).json({ users })
	} catch (err) {
		console.log('[api/v1/admin/users]', err)
		return res.status(500).json({ message: 'internal server error.' })
	}
}

async function getTasks(req, res) {
	try {
		const page = Number(req.query.page) || 1
		const limit = 20
		const skip = (page - 1) * limit

		const tasks = await Task.find()
			.populate('user_id', 'email')
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(limit)

		return res.status(200).json({ tasks })
	} catch (err) {
		console.log('[api/v1/admin/tasks]', err)
		return res.status(500).json({ message: 'internal server error.' })
	}
}

async function deleteTask(req, res) {
	try {
		const { id: _id } = req.params
		const task = await Task.findOneAndDelete({ _id })

		if (!task) {
			return res.status(404).json({
				message: 'Task not found.',
			})
		}

		return res.status(200).json({
			message: 'Task deleted successfully.',
		})
	} catch (err) {
		console.log('[DELETE api/v1/admin/task]', err)
		return res.status(500).json({ message: 'internal server error.' })
	}
}

async function getStats(req, res) {
	try {
		const totalUsers = await User.countDocuments()
		const totalTasks = await Task.countDocuments()

		const completedTasks = await Task.countDocuments({
			completed: true,
		})

		return res.status(200).json({
			totalUsers,
			totalTasks,
			completedTasks,
			pendingTasks: totalTasks - completedTasks,
		})
	} catch (err) {
		console.log('[api/v1/admin/stats]', err)

		return res.status(500).json({
			message: 'Internal server error.',
		})
	}
}

module.exports = {
	getUsers,
	getTasks,
	deleteTask,
	getStats,
}
