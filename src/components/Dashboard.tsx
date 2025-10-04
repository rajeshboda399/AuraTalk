import { useState, useEffect } from 'react';
import { User, Flashcard } from '../types';
import { api } from '../api';
import { Zap, Flame, MessageCircle, Sparkles, BookOpen, Users } from 'lucide-react';

interface DashboardProps {
  user: User;
  onNavigate: (page: string) => void;
}

const MOODS = [
  { name: 'Quick Hack', icon: '⚡', desc: 'Fast and focused' },
  { name: 'Deep Dive', icon: '🔍', desc: 'Thorough exploration' },
  { name: 'Chill Buddy', icon: '😎', desc: 'Relaxed learning' }
];

export default function Dashboard({ user, onNavigate }: DashboardProps) {
  const [currentUser, setCurrentUser] = useState(user);
  const [chatMessage, setChatMessage] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(false);

  const handleMoodChange = (mood: string) => {
    setCurrentUser({ ...currentUser, tutor_mood: mood });
  };

  const handleChat = async () => {
    if (!chatMessage.trim()) return;

    setLoading(true);
    try {
      const result = await api.tutorChat(chatMessage, currentUser.tutor_mood);
      if (result.success) {
        setChatResponse(result.response.message);
        setCurrentUser({ ...currentUser, xp: currentUser.xp + result.response.xp_earned });
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFlashcards = async () => {
    setLoading(true);
    try {
      const result = await api.generateFlashcards(currentUser.goal, 5);
      if (result.success) {
        setFlashcards(result.flashcards);
        setCurrentUser({ ...currentUser, xp: currentUser.xp + result.xp_earned });
      }
    } catch (error) {
      console.error('Flashcard generation error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Sparkles className="w-8 h-8 text-blue-500" />
              <h1 className="text-2xl font-bold text-gray-900">YoLearn</h1>
            </div>
            <div className="flex items-center space-x-6">
              <button
                onClick={() => onNavigate('memes')}
                className="text-gray-600 hover:text-blue-500 transition-colors"
              >
                Memes
              </button>
              <button
                onClick={() => onNavigate('squads')}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
              >
                <Users className="w-5 h-5" />
                <span>Squads</span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-3xl">{currentUser.avatar_url}</div>
                <div>
                  <div className="font-semibold text-sm">{currentUser.username}</div>
                  <div className="text-xs text-gray-500">{currentUser.xp} XP</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Your AI Tutor</h2>
                  <p className="text-gray-600">Goal: {currentUser.goal}</p>
                </div>
                <div className="text-6xl">{currentUser.avatar_url}</div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-3">Tutor Mood</p>
                <div className="grid grid-cols-3 gap-3">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.name}
                      onClick={() => handleMoodChange(mood.name)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        currentUser.tutor_mood === mood.name
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-3xl mb-1">{mood.icon}</div>
                      <div className="font-medium text-sm">{mood.name}</div>
                      <div className="text-xs text-gray-500">{mood.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleChat()}
                    placeholder="Ask your tutor anything..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleChat}
                    disabled={loading}
                    className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>

                {chatResponse && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-gray-800">{chatResponse}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Flashcards</h3>
                <button
                  onClick={handleGenerateFlashcards}
                  disabled={loading}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Generate</span>
                </button>
              </div>

              {flashcards.length > 0 ? (
                <div className="space-y-3">
                  {flashcards.slice(0, 3).map((card) => (
                    <div key={card.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="font-medium text-gray-900 mb-2">{card.question}</div>
                      <div className="text-sm text-gray-600">{card.answer}</div>
                      <div className="mt-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          card.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                          card.difficulty === 'hard' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {card.difficulty}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Generate flashcards to start learning!
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Progress</h3>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span className="font-medium">XP</span>
                    </div>
                    <span className="font-bold text-blue-500">{currentUser.xp}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full transition-all"
                      style={{ width: `${Math.min((currentUser.xp % 100), 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {100 - (currentUser.xp % 100)} XP to next level
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-6 h-6 text-orange-500" />
                    <div>
                      <div className="font-bold text-gray-900">{currentUser.streak} Day Streak</div>
                      <div className="text-xs text-gray-600">Keep it up!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-sm p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Daily Challenge</h3>
              <p className="text-sm mb-4 text-blue-100">Complete 5 flashcards today</p>
              <div className="w-full bg-blue-400 rounded-full h-2 mb-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '40%' }} />
              </div>
              <div className="text-xs">2/5 completed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
