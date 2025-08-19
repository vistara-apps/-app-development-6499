import React from 'react'
import { Crown, ArrowRight } from 'lucide-react'

function SubscriptionBanner({ repliesUsed, maxReplies }) {
  const percentage = (repliesUsed / maxReplies) * 100

  return (
    <div className="bg-gradient-to-r from-accent/10 to-primary/10 border-b border-accent/20">
      <div className="container py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="flex items-center space-x-sm">
              <Crown className="w-5 h-5 text-accent" />
              <span className="font-medium">Free Plan</span>
            </div>
            <div className="flex items-center space-x-sm">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <span className="text-sm text-text-secondary">
                {repliesUsed}/{maxReplies} replies today
              </span>
            </div>
          </div>
          
          <button className="bg-primary hover:bg-primary/90 text-white px-lg py-sm rounded-lg font-medium transition-colors duration-200 flex items-center space-x-sm">
            <span>Upgrade to Pro</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionBanner