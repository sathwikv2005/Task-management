const express = require('express')
const getUser = require('../controllers/api_v1/user')
const { getTasks, createTask, deleteTask, updateTask } = require('../controllers/api_v1/tasks')
const adminRouter = require('./v1/admin')
const { default: hasRoles } = require('../middleware/hasRoles')
const APIv1Router = express.Router()

APIv1Router.get('/user', getUser)

APIv1Router.post('/tasks', createTask)
APIv1Router.put('/tasks/:id', updateTask)
APIv1Router.delete('/tasks/:id', deleteTask)
adminRouter.delete('/tasks/:id', deleteTask)

APIv1Router.use('/admin', hasRoles('admin'), adminRouter)

module.exports = APIv1Router
