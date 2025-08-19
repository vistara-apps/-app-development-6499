import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('replyflow_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (err) {
        localStorage.removeItem('replyflow_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock user data
    const userData = {
      userId: 'user_' + Math.random().toString(36).substr(2, 9),
      email,
      subscriptionTier: 'free',
      dailyRepliesUsed: Math.floor(Math.random() * 5),
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('replyflow_user', JSON.stringify(userData))
  }

  const signup = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const userData = {
      userId: 'user_' + Math.random().toString(36).substr(2, 9),
      email,
      subscriptionTier: 'free',
      dailyRepliesUsed: 0,
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('replyflow_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('replyflow_user')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('replyflow_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    updateUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}