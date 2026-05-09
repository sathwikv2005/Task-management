require('dotenv').config()
const express = require('express')
const mongo = require('./config/mongo')
const { authMiddleWare } = require('./middleware/auth')
const userRouter = require('./routes/user')
const { default: hasRoles } = require('./middleware/hasRoles')
const adminRouter = require('./routes/admin')
const { createAdmin } = require('./controllers/admin')
const apiRouter = require('./routes/api')
const cookieParser = require('cookie-parser')
const app = express()
const port = process.env.PORT || 9000

app.use(express.json())
app.use(cookieParser())

// add an admin for testing purposes only.
if (process.env.NODE_ENV !== 'production') {
	app.post('/add/admin', createAdmin)
}

app.use('/user', userRouter)

//Authenticated routes
app.use(authMiddleWare)

//admin routes
app.use('/admin', hasRoles('admin'), adminRouter)

//api routes
app.use('/api', apiRouter)

const startServer = async () => {
	try {
		await mongo()

		app.listen(port, () => {
			console.log(`Server running at http://127.0.0.1:${port}`)
		})
	} catch (err) {
		console.error(err)
	}
}

startServer()
