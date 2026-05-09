const swaggerAutogen = require('swagger-autogen')()

const doc = {
	info: {
		title: 'Task API',
		description: 'API documentation',
	},
	host: 'localhost:3000',
	schemes: ['http'],
}

const outputFile = './swagger-output.json'
const endpointsFiles = ['./server.js']

swaggerAutogen(outputFile, endpointsFiles, doc)
