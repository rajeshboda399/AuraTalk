# YoLearn Backend API

Flask-based REST API for the YoLearn AI Companion Tutor application.

## Features

- Mock authentication (Discord/WhatsApp simulation)
- User management
- AI Tutor chat with mood modes
- Flashcard generation
- Viral meme generator
- Study squad system with leaderboards

## API Endpoints

### Authentication
- `POST /api/auth/mock-login` - Mock login with Discord/WhatsApp

### Users
- `POST /api/users` - Create new user
- `GET /api/users/<user_id>` - Get user details
- `PATCH /api/users/<user_id>` - Update user

### AI Tutor
- `POST /api/tutor/chat` - Chat with AI tutor

### Flashcards
- `POST /api/flashcards/generate` - Generate flashcards

### Memes
- `POST /api/memes/generate` - Generate viral meme
- `POST /api/memes/<meme_id>/share` - Share meme

### Squads
- `GET /api/squads` - List all squads
- `POST /api/squads` - Create new squad
- `POST /api/squads/<squad_id>/join` - Join squad
- `GET /api/squads/<squad_id>/leaderboard` - Squad leaderboard
- `GET /api/leaderboard/global` - Global leaderboard

## Setup

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Server runs on http://localhost:5000
