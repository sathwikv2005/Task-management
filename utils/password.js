const bcrypt = require('bcrypt')

export async function hashPassword(pwd) {
	return await bcrypt.hash(pwd, 10)
}

export async function comparePassword(pwd, hash) {
	return bcrypt.compare(pwd, hash)
}
