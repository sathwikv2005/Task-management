require('dotenv').config()
const path = require('path')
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
const swaggerUi = require('swagger-ui-express')
const swaggerFile = require('./docs/swagger-output.json')
const port = process.env.PORT || 9000

app.use(express.json())
app.use(cookieParser())

//api documentation
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile))

// add an admin for testing purposes only.
if (process.env.NODE_ENV !== 'production') {
	app.post('/add/admin', (req, res) => {
		// #swagger.tags = ['Development']
		// #swagger.summary = 'Create admin (development only)'
		// #swagger.description = 'For testing purposes, creates an admin account. Please use this end point to create your initial admin account'

		return createAdmin(req, res)
	})
}

app.use('/user', userRouter)

//Authenticated routes
//admin routes
app.use('/admin', authMiddleWare, hasRoles('admin'), adminRouter)

//api routes
app.use('/api', authMiddleWare, apiRouter)

//serve react app
const frontendPath = path.join(__dirname, '/frontend/dist')

app.use(express.static(frontendPath))

app.get('/{*any}', (req, res) => {
	res.sendFile(path.join(frontendPath, 'index.html'))
})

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
