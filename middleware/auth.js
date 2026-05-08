const { verifyJWT } = require('../utils/jwt')

function authMiddleWare(req, res, next) {
	try {
		const authHeader = req.headers.authorization

		if (!authHeader) {
			return res.status(401).json({
				message: 'Authorization token missing.',
			})
		}

		const token = authHeader.split(' ')[1]

		const decoded = verifyJWT(token)

		req.user = decoded

		next()
	} catch (err) {
		console.log(err)
		return res.status(401).json({
			message: 'Invalid token provided.',
		})
	}
}

module.exports = {
	authMiddleWare,
}
