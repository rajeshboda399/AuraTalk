const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  async mockLogin(provider: string, username: string) {
    const response = await fetch(`${API_BASE_URL}/auth/mock-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, username })
    });
    return response.json();
  },

  async createUser(userData: any) {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  async getUser(userId: string) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return response.json();
  },

  async updateUser(userId: string, updates: any) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return response.json();
  },

  async tutorChat(message: string, mood: string) {
    const response = await fetch(`${API_BASE_URL}/tutor/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, mood })
    });
    return response.json();
  },

  async generateFlashcards(topic: string, count: number = 5) {
    const response = await fetch(`${API_BASE_URL}/flashcards/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, count })
    });
    return response.json();
  },

  async generateMeme(topic: string) {
    const response = await fetch(`${API_BASE_URL}/memes/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });
    return response.json();
  },

  async shareMeme(memeId: string) {
    const response = await fetch(`${API_BASE_URL}/memes/${memeId}/share`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  },

  async getSquads() {
    const response = await fetch(`${API_BASE_URL}/squads`);
    return response.json();
  },

  async createSquad(name: string, description: string, userId: string) {
    const response = await fetch(`${API_BASE_URL}/squads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description, user_id: userId })
    });
    return response.json();
  },

  async joinSquad(squadId: string, userId: string) {
    const response = await fetch(`${API_BASE_URL}/squads/${squadId}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId })
    });
    return response.json();
  },

  async getSquadLeaderboard(squadId: string) {
    const response = await fetch(`${API_BASE_URL}/squads/${squadId}/leaderboard`);
    return response.json();
  },

  async getGlobalLeaderboard() {
    const response = await fetch(`${API_BASE_URL}/leaderboard/global`);
    return response.json();
  }
};
