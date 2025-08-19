import React, { useState } from 'react'
import { Copy, Check, Send, Loader2 } from 'lucide-react'

function ReplyGenerator({ replies, isGenerating, originalMessage }) {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  if (!originalMessage && !isGenerating && replies.length === 0) {
    return (
      <div className="bg-surface border-2 border-dashed border-gray-200 rounded-lg p-xl text-center">
        <div className="space-y-md">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
            <Send className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">Ready to Generate Replies</h3>
            <p className="text-sm text-text-secondary mt-sm">
              Enter a message and select your preferred tone to get started
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <h3 className="font-semibold text-lg flex items-center space-x-sm">
        <Send className="w-5 h-5" />
        <span>Smart Reply Suggestions</span>
      </h3>

      {isGenerating && (
        <div className="space-y-md">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-surface border border-gray-200 rounded-lg p-lg animate-pulse">
              <div className="flex items-center space-x-sm mb-md">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-text-secondary">Generating reply {i}...</span>
              </div>
              <div className="space-y-sm">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {replies.length > 0 && !isGenerating && (
        <div className="space-y-md animate-fade-in">
          {replies.map((reply, index) => (
            <div key={index} className="bg-surface border border-gray-200 rounded-lg p-lg shadow-card hover:shadow-modal transition-shadow duration-200">
              <div className="flex items-start justify-between space-x-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-sm mb-sm">
                    <span className="text-xs bg-primary/10 text-primary px-sm py-xs rounded font-medium">
                      Reply {index + 1}
                    </span>
                  </div>
                  <p className="text-base leading-7 text-text-primary">{reply}</p>
                </div>
                <div className="flex space-x-sm">
                  <button
                    onClick={() => handleCopy(reply, index)}
                    className="p-sm hover:bg-gray-100 rounded-md transition-colors duration-200"
                    title="Copy to clipboard"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-text-secondary" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReplyGenerator