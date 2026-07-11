import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'

interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  avatar: string
  genderPreference: string
  budgetPreference: string
  favoriteNotes: string[]
  favoriteFamilies: string[]
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('pps_token'))
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('pps_token')
    localStorage.removeItem('pps_user')
  }, [])

  // Verify token on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('pps_token')
      const storedUser = localStorage.getItem('pps_user')

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser))  // set immediately from cache
          const { data } = await authAPI.getMe()
          setUser(data.user)
          localStorage.setItem('pps_user', JSON.stringify(data.user))
        } catch {
          // If getMe fails (e.g. rate limited or network), keep cached user
          // Only logout on 401
        }
      }
      setIsLoading(false)
    }
    initAuth()

    // Listen for global logout events (401 from interceptor)
    window.addEventListener('auth:logout', logout)
    return () => window.removeEventListener('auth:logout', logout)
  }, [logout])

  const login = async (email: string, password: string) => {
    const { data } = await authAPI.login({ email, password })
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('pps_token', data.token)
    localStorage.setItem('pps_user', JSON.stringify(data.user))
  }

  const register = async (formData: any) => {
    const { data } = await authAPI.register(formData)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('pps_token', data.token)
    localStorage.setItem('pps_user', JSON.stringify(data.user))
  }

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('pps_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user, token, isAuthenticated: !!user, isAdmin: user?.role === 'admin',
      isLoading, login, register, logout, updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
