const jwt = require('jsonwebtoken')

export function generateToken(payload) {
	return jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: '1d',
	})
}

export function verifyJWT(token) {
	return jwt.verify(token, process.env.JWT_SECRET)
}
