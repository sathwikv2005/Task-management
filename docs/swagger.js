const swaggerJsDoc = require('swagger-jsdoc')

const options = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'Task API',
			version: '1.0.0',
			description: 'API documentation',
		},
		servers: [
			{
				url: 'http://localhost:9000/',
			},
		],
		components: {
			securitySchemes: {
				cookieAuth: {
					type: 'apiKey',
					in: 'cookie',
					name: 'token',
				},
			},
		},
	},
	apis: ['./routes/*.js'],
}

const swaggerSpec = swaggerJsDoc(options)

module.exports = swaggerSpec
