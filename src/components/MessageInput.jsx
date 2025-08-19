import React from 'react'
import { MessageSquare } from 'lucide-react'

function MessageInput({ value, onChange, placeholder }) {
  return (
    <div className="space-y-sm">
      <label className="flex items-center space-x-sm text-sm font-medium text-text-primary">
        <MessageSquare className="w-4 h-4" />
        <span>Original Message</span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-32 p-md border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
      />
    </div>
  )
}

export default MessageInput