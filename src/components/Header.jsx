import React from 'react'
import { User, Crown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Header({ onAuthClick }) {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-gray-200 shadow-card">
      <div className="container py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">RF</span>
            </div>
            <span className="font-semibold text-lg">ReplyFlow AI</span>
          </div>

          <div className="flex items-center space-x-md">
            {isAuthenticated ? (
              <div className="flex items-center space-x-md">
                <div className="flex items-center space-x-sm bg-gray-50 px-md py-sm rounded-lg">
                  {user?.subscriptionTier === 'pro' && (
                    <Crown className="w-4 h-4 text-yellow-500" />
                  )}
                  <User className="w-4 h-4 text-text-secondary" />
                  <span className="text-sm font-medium">{user?.email}</span>
                  <span className="text-xs bg-accent/20 text-accent px-sm py-xs rounded capitalize">
                    {user?.subscriptionTier}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-primary hover:bg-primary/90 text-white px-lg py-sm rounded-lg font-medium transition-colors duration-200"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header