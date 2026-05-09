const express = require('express')
const { getUsers, deleteTask, getTasks, getStats } = require('../../controllers/api_v1/admin')
const adminRouter = express.Router()

adminRouter.get('/users', getUsers)
adminRouter.get('/tasks', getTasks)
adminRouter.delete('/tasks/:id', deleteTask)
adminRouter.get('/stats', getStats)

module.exports = adminRouter
