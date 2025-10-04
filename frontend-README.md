# YoLearn Frontend

React + TypeScript + Vite frontend for the YoLearn AI Companion Tutor.

## Features

- **Onboarding**: Multi-step wizard with provider selection, goal setting, and avatar customization
- **Dashboard**: Main hub with AI tutor chat, flashcard generation, and progress tracking
- **Meme Generator**: Create and share viral learning memes
- **Squads**: Join study groups and compete on leaderboards

## Components

- `Onboarding.tsx` - User onboarding flow (4 steps)
- `Dashboard.tsx` - Main learning interface with tutor and flashcards
- `MemeGenerator.tsx` - Viral meme creation tool
- `Squads.tsx` - Study squad management and leaderboards

## Setup

```bash
npm install
npm run dev
```

Frontend runs on http://localhost:5173

Make sure the Flask backend is running on http://localhost:5000 for full functionality.

## Build

```bash
npm run build
```

## Tech Details

- **Vite**: Fast build tool and dev server
- **React 18**: UI library with hooks
- **TypeScript**: Type-safe development
- **TailwindCSS**: Utility-first styling
- **Lucide React**: Beautiful icon set
