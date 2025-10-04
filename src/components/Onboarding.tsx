import { useState } from 'react';
import { User } from '../types';
import { Sparkles, Target, Zap } from 'lucide-react';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

const AVATARS = ['🤖', '🦊', '🐼', '🦉', '🐱', '🦄', '🐉', '🦁'];
const GOALS = [
  'Master Python Programming',
  'Learn Web Development',
  'Understand Machine Learning',
  'Build Mobile Apps',
  'Ace My Exams',
  'Learn Data Science'
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [username, setUsername] = useState('');
  const [provider, setProvider] = useState('');

  const handleProviderSelect = (selectedProvider: string) => {
    setProvider(selectedProvider);
    setStep(2);
  };

  const handleGoalSelect = (goal: string) => {
    setSelectedGoal(goal);
    setStep(3);
  };

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
    setStep(4);
  };

  const handleComplete = () => {
    const user: User = {
      id: `user_${Date.now()}`,
      username: username || `user_${Math.floor(Math.random() * 10000)}`,
      email: `${username}@${provider.toLowerCase()}.com`,
      auth_provider: provider,
      avatar_url: selectedAvatar,
      goal: selectedGoal,
      xp: 0,
      streak: 0,
      tutor_mood: 'Quick Hack'
    };

    setTimeout(() => {
      onComplete(user);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        {step === 1 && (
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <Sparkles className="w-20 h-20 text-blue-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Welcome to YoLearn!</h1>
            <p className="text-xl text-gray-600">Your AI-powered learning companion</p>

            <div className="space-y-4 pt-8">
              <p className="text-sm text-gray-500 uppercase tracking-wide">Choose Your Login</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleProviderSelect('Discord')}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  <div className="text-4xl mb-2">💬</div>
                  <div className="font-semibold">Discord</div>
                </button>
                <button
                  onClick={() => handleProviderSelect('WhatsApp')}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all"
                >
                  <div className="text-4xl mb-2">📱</div>
                  <div className="font-semibold">WhatsApp</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="flex items-center justify-center">
              <Target className="w-16 h-16 text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold text-center text-gray-900">What's your goal?</h2>
            <p className="text-center text-gray-600">Choose what you want to learn</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
              {GOALS.map((goal) => (
                <button
                  key={goal}
                  onClick={() => handleGoalSelect(goal)}
                  className="p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  <div className="font-medium">{goal}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div className="flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold text-center text-gray-900">Pick your avatar</h2>
            <p className="text-center text-gray-600">Choose your learning buddy</p>

            <div className="grid grid-cols-4 gap-4 pt-4">
              {AVATARS.map((avatar) => (
                <button
                  key={avatar}
                  onClick={() => handleAvatarSelect(avatar)}
                  className="p-6 text-5xl border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 hover:scale-110 transition-all"
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8">
            <div className="flex items-center justify-center">
              <Zap className="w-16 h-16 text-yellow-500" />
            </div>
            <h2 className="text-3xl font-bold text-center text-gray-900">Almost there!</h2>
            <p className="text-center text-gray-600">Choose your username</p>

            <div className="pt-4 space-y-6">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
              />

              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <div className="flex items-center space-x-4">
                  <div className="text-5xl">{selectedAvatar}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-lg">{username || 'Your Name'}</div>
                    <div className="text-sm text-gray-600">Goal: {selectedGoal}</div>
                    <div className="text-sm text-gray-500">via {provider}</div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleComplete}
                disabled={!username}
                className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
              >
                Start Learning! 🚀
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-center space-x-2 mt-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-2 w-2 rounded-full ${
                s <= step ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
