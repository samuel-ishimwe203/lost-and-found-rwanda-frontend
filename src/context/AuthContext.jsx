// context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuthStore } from '../store'

const AuthContext = createContext()

export { AuthContext }

export function AuthProvider({ children }) {
  const authStore = useAuthStore()
  
  // Local state to match existing interface
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Sync with store on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check if user exists in store
        if (authStore.user && authStore.token) {
          setUser(authStore.user)
          setIsAuthenticated(true)
          
          // Verify token
          try {
            await authStore.fetchCurrentUser()
          } catch (error) {
            console.log('Token verification failed, using stored data')
          }
        } else {
          setUser(null)
          setIsAuthenticated(false)
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        setUser(null)
        setIsAuthenticated(false)
      } 
    }

    initAuth()
  }, [])

  // Listen to store changes
  useEffect(() => {
    setUser(authStore.user)
    setIsAuthenticated(!!authStore.token)
  }, [authStore.user, authStore.token])

  const login = async (credentials) => {
    try {
      const response = await authStore.login(credentials)
      return response.data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const response = await authStore.register(userData)
      return response
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  const registerPolice = async (policeData) => {
    try {
      const response = await authStore.registerPolice(policeData)
      return response
    } catch (error) {
      console.error('Police registration error:', error)
      throw error
    }
  }

  const logout = () => {
    authStore.logout()
  }

  const updateUser = (updatedUser) => {
    authStore.updateUser(updatedUser)
  }

  const clearError = () => {
    authStore.clearError()
  }

  return (
    <AuthContext.Provider value={{ 
      user: authStore.user,
      isAuthenticated: !!authStore.token,
      loading: authStore.loading,
      error: authStore.error,
      login, 
      logout,
      register,
      registerPolice,
      updateUser,
      clearError
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}