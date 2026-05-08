const express = require('express')
const getUser = require('../controllers/api_v1/user')
const { getTasks, createTask, deleteTask, updateTask } = require('../controllers/api_v1/tasks')
const APIv1Router = express.Router()

APIv1Router.get('/user', getUser)

APIv1Router.get('/tasks', getTasks)
APIv1Router.post('/task', createTask)

APIv1Router.put('/task/:id', updateTask)
APIv1Router.delete('/task/:id', deleteTask)

module.exports = APIv1Router
