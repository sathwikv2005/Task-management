const express = require('express')
const APIv1Router = require('./APIv1')
const apiRouter = express.Router()

apiRouter.use('/v1', APIv1Router)

// API versioning
// apiRouter.use('/v2', APIv2Router)

module.exports = apiRouter
