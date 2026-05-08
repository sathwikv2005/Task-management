require('dotenv').config()
const express = require('express')
const mongo = require('./config/mongo')
const { default: authMiddleWare } = require('./middleware/auth')
const userRouter = require('./routes/user')
const app = express()
const port = process.env.PORT || 9000

app.use(express.json())

app.use('/user', userRouter)

app.use(authMiddleWare)
//Authenticated routes

app.listen(port, async () => {
	await mongo()
	console.log(`Server running at http://127.0.0.1:${port}`)
})
