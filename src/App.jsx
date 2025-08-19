import React, { useState } from 'react'
import Header from './components/Header'
import MessageInput from './components/MessageInput'
import ToneSelector from './components/ToneSelector'
import ReplyGenerator from './components/ReplyGenerator'
import AuthModal from './components/AuthModal'
import SubscriptionBanner from './components/SubscriptionBanner'
import { AuthProvider, useAuth } from './context/AuthContext'
import { generateReply } from './services/aiService'

function AppContent() {
  const { user, isAuthenticated } = useAuth()
  const [originalMessage, setOriginalMessage] = useState('')
  const [selectedTone, setSelectedTone] = useState('professional')
  const [customPrompt, setCustomPrompt] = useState('')
  const [replies, setReplies] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateReplies = async () => {
    if (!originalMessage.trim()) {
      setError('Please enter a message to reply to')
      return
    }

    if (!isAuthenticated) {
      setShowAuthModal(true)
      return
    }

    // Check subscription limits (free tier has daily limits)
    if (user?.subscriptionTier === 'free' && user?.dailyRepliesUsed >= 10) {
      setError('Daily reply limit reached. Upgrade to Pro for unlimited replies.')
      return
    }

    setIsGenerating(true)
    setError('')
    
    try {
      const generatedReplies = await generateReply(originalMessage, selectedTone, customPrompt)
      setReplies(generatedReplies)
    } catch (err) {
      setError('Failed to generate replies. Please try again.')
      console.error('Reply generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header onAuthClick={() => setShowAuthModal(true)} />
      
      {user?.subscriptionTier === 'free' && (
        <SubscriptionBanner 
          repliesUsed={user?.dailyRepliesUsed || 0}
          maxReplies={10}
        />
      )}

      <main className="container py-xl">
        <div className="max-w-4xl mx-auto space-y-xl">
          <div className="text-center space-y-md">
            <h1 className="text-5xl font-bold text-text-primary">
              ReplyFlow AI
            </h1>
            <p className="text-xl text-text-secondary">
              Effortlessly craft smart replies, tailored to any message and context
            </p>
          </div>

          <div className="grid gap-xl lg:grid-cols-2">
            <div className="space-y-lg">
              <MessageInput 
                value={originalMessage}
                onChange={setOriginalMessage}
                placeholder="Paste the message you want to reply to..."
              />
              
              <ToneSelector 
                selectedTone={selectedTone}
                onToneChange={setSelectedTone}
                customPrompt={customPrompt}
                onCustomPromptChange={setCustomPrompt}
              />

              <button
                onClick={handleGenerateReplies}
                disabled={isGenerating || !originalMessage.trim()}
                className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-300 text-white font-semibold py-md px-lg rounded-lg transition-colors duration-200"
              >
                {isGenerating ? 'Generating Replies...' : 'Generate Smart Replies'}
              </button>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-lg py-md rounded-lg">
                  {error}
                </div>
              )}
            </div>

            <ReplyGenerator 
              replies={replies}
              isGenerating={isGenerating}
              originalMessage={originalMessage}
            />
          </div>
        </div>
      </main>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App