const { generateToken } = require('../utils/jwt')

const { hashPassword } = require('../utils/password')
const User = require('../schema/userSchema')

async function createAdmin(req, res) {
	try {
		const { email, password } = req.body

		const existingUser = await User.findOne({ email })
		if (existingUser) {
			if (existingUser.role === 'admin')
				return res.status(409).json({ message: 'Email already in use' })

			const hash = await hashPassword(password)
			await upgradeToAdmin(existingUser, hash)

			return res.status(200).json({
				message: 'User upgraded to admin',
				user: {
					role: existingUser.role,
					email: existingUser.email,
				},
			})
		}
		const hash = await hashPassword(password)
		const user = new User({
			email,
			password: hash,
			role: 'admin',
		})

		await user.save()

		return res.status(201).json({
			user: {
				role: user.role,
				email: user.email,
			},
		})
	} catch (err) {
		console.error('[createAdmin]', err)
		return res.status(500).json({ message: 'Internal server error.' })
	}
}

async function upgradeToAdmin(user, hash) {
	user.role = 'admin'
	user.password = hash
	await user.save()
}

module.exports = {
	createAdmin,
}
