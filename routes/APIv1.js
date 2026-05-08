const express = require('express')
const getUser = require('../controllers/api_v1/user')
const APIv1Router = express.Router()

APIv1Router.get('/user', getUser)

module.exports = APIv1Router
