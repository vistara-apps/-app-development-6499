import React from 'react'
import { Palette, Settings } from 'lucide-react'

const toneOptions = [
  { value: 'professional', label: 'Professional', description: 'Formal and business-appropriate' },
  { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
  { value: 'concise', label: 'Concise', description: 'Brief and to the point' },
  { value: 'casual', label: 'Casual', description: 'Relaxed and informal' },
  { value: 'enthusiastic', label: 'Enthusiastic', description: 'Energetic and positive' },
  { value: 'custom', label: 'Custom', description: 'Define your own style' }
]

function ToneSelector({ selectedTone, onToneChange, customPrompt, onCustomPromptChange }) {
  return (
    <div className="space-y-md">
      <label className="flex items-center space-x-sm text-sm font-medium text-text-primary">
        <Palette className="w-4 h-4" />
        <span>Reply Tone & Style</span>
      </label>
      
      <div className="grid grid-cols-2 gap-sm">
        {toneOptions.map((tone) => (
          <button
            key={tone.value}
            onClick={() => onToneChange(tone.value)}
            className={`p-md text-left border rounded-lg transition-all duration-200 ${
              selectedTone === tone.value
                ? 'border-primary bg-primary/5 shadow-card'
                : 'border-gray-200 hover:border-gray-300 bg-surface'
            }`}
          >
            <div className="font-medium text-sm">{tone.label}</div>
            <div className="text-xs text-text-secondary mt-xs">{tone.description}</div>
          </button>
        ))}
      </div>

      {selectedTone === 'custom' && (
        <div className="space-y-sm animate-slide-up">
          <label className="flex items-center space-x-sm text-sm font-medium text-text-primary">
            <Settings className="w-4 h-4" />
            <span>Custom Style Instructions</span>
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => onCustomPromptChange(e.target.value)}
            placeholder="Describe the tone and style you want (e.g., 'Reply as a helpful customer service agent with empathy and solutions')"
            className="w-full h-20 p-md border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          />
        </div>
      )}
    </div>
  )
}

export default ToneSelector