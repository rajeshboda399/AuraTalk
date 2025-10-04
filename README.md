# YoLearn - AI Companion Tutor

A full-stack learning application featuring AI tutoring, flashcard generation, viral meme creation, and study squads.

## Features

- **Onboarding Flow**: Quick 30-second setup with goal selection and avatar customization
- **AI Tutor Dashboard**: Interactive chat with multiple mood modes (Quick Hack, Deep Dive, Chill Buddy)
- **Smart Flashcards**: AI-generated study cards with difficulty levels
- **Viral Meme Generator**: Turn learning topics into shareable memes
- **Study Squads**: Join groups, compete on leaderboards, and learn together
- **Progress Tracking**: XP system and streak counter for motivation

## Tech Stack

- **Frontend**: React + TypeScript + Vite + TailwindCSS
- **Backend**: Flask (Python) + Flask-CORS
- **Database**: Supabase (configured but using mock API for demo)
- **Icons**: Lucide React

## Project Structure

```
project/
├── backend/
│   ├── app.py              # Flask API server
│   ├── requirements.txt    # Python dependencies
│   └── README.md          # Backend documentation
├── src/
│   ├── components/
│   │   ├── Onboarding.tsx    # User onboarding flow
│   │   ├── Dashboard.tsx     # Main learning dashboard
│   │   ├── MemeGenerator.tsx # Meme creation tool
│   │   └── Squads.tsx        # Study squads & leaderboard
│   ├── types.ts              # TypeScript interfaces
│   ├── api.ts                # API client functions
│   └── App.tsx               # Main app component
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/mock-login` - Simulate login

### Users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user
- `PATCH /api/users/:id` - Update user

### AI Tutor
- `POST /api/tutor/chat` - Chat with tutor

### Flashcards
- `POST /api/flashcards/generate` - Generate flashcards

### Memes
- `POST /api/memes/generate` - Generate meme
- `POST /api/memes/:id/share` - Share meme

### Squads
- `GET /api/squads` - List squads
- `POST /api/squads` - Create squad
- `POST /api/squads/:id/join` - Join squad
- `GET /api/squads/:id/leaderboard` - Squad leaderboard
- `GET /api/leaderboard/global` - Global leaderboard

## Development

See the "Steps to Implement & Run" section below for setup instructions.
