require('dotenv').config()
const express = require('express')
const mongo = require('./config/mongo')
const app = express()
const port = process.env.PORT || 9000

app.listen(port, async () => {
	await mongo()
	console.log(`Server running at http://127.0.0.1:${port}`)
})
