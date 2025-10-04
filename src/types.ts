export interface User {
  id: string;
  username: string;
  email: string;
  auth_provider: string;
  avatar_url: string;
  goal: string;
  xp: number;
  streak: number;
  tutor_mood: string;
  created_at?: string;
  last_active?: string;
}

export interface Squad {
  id: string;
  name: string;
  description: string;
  member_count: number;
  total_xp: number;
  created_at: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  difficulty: string;
  created_at: string;
}

export interface Meme {
  id: string;
  text: string;
  image_url: string;
  shares: number;
  created_at: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar_url: string;
  xp: number;
  streak: number;
}
