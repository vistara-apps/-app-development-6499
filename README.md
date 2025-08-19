# ReplyFlow AI

An AI-powered web application that generates contextual and tone-customized replies for messaging platforms, helping users save time and communicate more effectively.

## Features

- **Contextual Reply Generation**: Analyzes incoming messages to suggest relevant replies
- **Tone & Style Customization**: Choose from predefined tones or create custom style prompts
- **Smart Reply Suggestions**: Quick, one-tap reply options for common scenarios
- **Subscription Tiers**: Free tier with daily limits, Pro tier with unlimited access
- **User Authentication**: Secure login and account management

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
3. Add your OpenRouter API key to the `.env` file:
   ```
   VITE_OPENROUTER_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenRouter API (Google Gemini 2.0 Flash)
- **Icons**: Lucide React
- **State Management**: React Context

## Architecture

The app follows a modular component architecture:

- `components/` - Reusable UI components
- `context/` - React Context providers for state management
- `services/` - API services and business logic
- `styles/` - Custom CSS and Tailwind configuration

## Design System

The app uses a custom design system with:
- Consistent color palette (primary blues, accent greens)
- Typography scale with semantic naming
- Spacing system based on 4px grid
- Component variants with proper state handling

## Subscription Model

- **Free Tier**: 10 replies per day
- **Pro Tier**: Unlimited replies + advanced features
- **Business Tier**: Team features + priority support

## Future Enhancements

- Platform integrations (Discord, Slack)
- Reply history and favorites
- Team collaboration features
- Advanced analytics
- Mobile app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details