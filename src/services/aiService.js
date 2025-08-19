import OpenAI from 'openai'

// Initialize OpenAI with OpenRouter
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

const tonePrompts = {
  professional: "Respond in a professional, formal tone suitable for business communication.",
  friendly: "Respond in a warm, friendly, and approachable tone.",
  concise: "Respond briefly and to the point, keeping the reply short and clear.",
  casual: "Respond in a relaxed, informal tone as you would with a friend.",
  enthusiastic: "Respond with energy, positivity, and enthusiasm."
}

export async function generateReply(originalMessage, tone, customPrompt = '') {
  try {
    const systemPrompt = customPrompt || tonePrompts[tone] || tonePrompts.professional
    
    const prompt = `
You are an AI assistant that generates contextually appropriate replies to messages.

Original message: "${originalMessage}"

Instructions: ${systemPrompt}

Generate 3 different reply options that:
1. Are contextually relevant to the original message
2. Match the requested tone/style
3. Are appropriate in length (not too short, not too long)
4. Provide value or move the conversation forward

Return only the 3 replies, separated by "---" markers.
`

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response generated')
    }

    // Split the response into individual replies
    const replies = content
      .split('---')
      .map(reply => reply.trim())
      .filter(reply => reply.length > 0)
      .slice(0, 3) // Ensure we only get 3 replies

    // Fallback if splitting didn't work as expected
    if (replies.length === 0) {
      return [content]
    }

    return replies

  } catch (error) {
    console.error('AI service error:', error)
    
    // Return fallback replies if API fails
    return [
      "Thank you for your message. I'll get back to you soon.",
      "I appreciate you reaching out. Let me review this and respond accordingly.",
      "Thanks for the update. I'll take a look at this and follow up."
    ]
  }
}