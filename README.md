# Physics Tutor AI

A sophisticated AI-powered physics tutoring application built with React, TypeScript, and OpenAI's GPT models. This app provides personalized physics education with adaptive prompting, smart suggestions, and comprehensive learning analytics.

## 🚀 Features

### Core Functionality
- **AI-Powered Tutoring**: Advanced physics tutoring with GPT-3.5-turbo integration
- **Adaptive Learning**: Context-aware prompting based on student progress and learning style
- **Smart Suggestions**: Categorized learning prompts for different scenarios
- **Progressive Difficulty**: Adaptive content complexity based on understanding
- **Markdown Rendering**: Rich text formatting for better readability

### Educational Features
- **Pedagogical Framework**: Research-based teaching strategies including Socratic questioning
- **Misconception Detection**: Identifies and addresses common physics misconceptions
- **Learning Analytics**: Tracks student progress and provides feedback
- **Multiple Learning Styles**: Visual, kinesthetic, auditory, and reading/writing support
- **Mathematical Reasoning**: Specialized prompts for physics problem-solving

### User Experience
- **Personalized Interface**: User context setup for tailored learning
- **Interactive Chat**: Real-time conversation with AI tutor
- **Progress Tracking**: Persistent chat history and user progress
- **Responsive Design**: Beautiful, modern UI with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Markdown**: React Markdown
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-3.5-turbo
- **Authentication**: Supabase Auth

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd physics_tutor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_OPENAI_API_KEY=your_openai_api_key
   ```

4. **Set up Supabase database**
   Run the migration file in your Supabase dashboard:
   ```sql
   -- Run the contents of supabase/migrations/20251016031725_create_physics_tutor_schema.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 🗄️ Database Schema

The app uses the following main tables:

- **courses**: Physics courses (High School Physics, Quantum Mechanics, etc.)
- **topics**: Individual topics within each course
- **user_progress**: Tracks student progress and completion status
- **chat_history**: Persistent conversation history

## 🎯 Usage

### For Students
1. **Browse Courses**: Select from available physics courses
2. **Choose Topics**: Pick specific topics to study
3. **Set Preferences**: Configure your physics level and learning style
4. **Start Learning**: Engage with the AI tutor through interactive chat
5. **Use Smart Suggestions**: Click on categorized prompts for guided learning

### Learning Modes
- **Detailed Lecture**: Comprehensive explanations with examples
- **Quick Overview**: Concise summaries of key concepts
- **Practice Problems**: Work through exercises together
- **Quiz Mode**: Test your understanding
- **Conceptual Understanding**: Deep dive into physics concepts

## 🔧 Advanced Features

### Adaptive Prompting
The app uses sophisticated prompting strategies:
- **Socratic Questioning**: Guides discovery through questions
- **Concrete-to-Abstract**: Progressive concept development
- **Worked Examples**: Step-by-step problem solving
- **Metacognitive Prompting**: Develops self-regulation skills

### Smart Suggestions
Categorized learning prompts:
- **Conceptual Understanding**: "Can you explain this in your own words?"
- **Problem Solving**: "Let's break this problem into smaller parts"
- **Practice & Application**: "Let's work through a similar problem"
- **Mathematical Reasoning**: "What physical principles apply here?"

### Error Handling
Robust error handling with contextual fallbacks:
- API connection issues
- Rate limiting
- Timeout handling
- Context-aware error messages

## 🎨 UI Components

- **CoursesView**: Course selection interface
- **TopicsView**: Topic browsing and selection
- **ChatInterface**: Main tutoring interface with smart suggestions
- **ProgressTracker**: Learning progress visualization

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The app can be deployed to any platform that supports React applications:
- Netlify
- AWS Amplify
- Railway
- Render

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `VITE_OPENAI_API_KEY` | OpenAI API key | Yes |

## 📚 API Integration

### OpenAI Integration
- Uses GPT-3.5-turbo for tutoring responses
- Implements advanced prompting strategies
- Handles rate limiting and errors gracefully

### Supabase Integration
- User authentication and authorization
- Real-time data synchronization
- Row Level Security (RLS) policies

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Structure
```
src/
├── components/          # React components
│   ├── ChatInterface.tsx
│   ├── CoursesView.tsx
│   └── TopicsView.tsx
├── lib/                 # Utility libraries
│   ├── openai.ts       # AI integration
│   └── supabase.ts     # Database client
└── App.tsx             # Main application
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for providing the GPT API
- Supabase for the backend infrastructure
- React and TypeScript communities
- Physics education research for pedagogical frameworks

## 📞 Support

For support, email support@example.com or create an issue in the repository.

---

**Built with ❤️ for physics education**
