const express = require('express')
const { loginUser, createUser } = require('../controllers/user')
const loginValidation = require('../validators/auth')
const validate = require('../middleware/validate')
const userRouter = express.Router()

userRouter.post('/login', loginValidation, validate, loginUser)

userRouter.post('/create', loginValidation, validate, createUser)

module.exports = userRouter
