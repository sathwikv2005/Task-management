import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		checkAuth()
	}, [])

	async function checkAuth() {
		try {
			const res = await fetch('/api/v1/user', {
				method: 'GET',
				credentials: 'include',
			})

			if (!res.ok) {
				throw new Error('Unauthorized')
			}

			const data = await res.json()

			setUser(data)
		} catch (err) {
			console.log(err)
			setUser(null)
		} finally {
			setLoading(false)
		}
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				setUser,
				loading,
				checkAuth,
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	return useContext(AuthContext)
}
