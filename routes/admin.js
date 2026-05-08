const express = require('express')
const { loginAdmin, createAdmin } = require('../controllers/admin')
const loginValidation = require('../validators/auth')
const validate = require('../middleware/validate')
const adminRouter = express.Router()

adminRouter.post('/create', loginValidation, validate, createAdmin)

module.exports = adminRouter
