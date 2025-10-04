import { useState } from 'react';
import { User, Meme } from '../types';
import { api } from '../api';
import { Sparkles, Copy, Share2, ArrowLeft } from 'lucide-react';

interface MemeGeneratorProps {
  user: User;
  onNavigate: (page: string) => void;
}

export default function MemeGenerator({ user, onNavigate }: MemeGeneratorProps) {
  const [topic, setTopic] = useState('');
  const [meme, setMeme] = useState<Meme | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await api.generateMeme(topic);
      if (result.success) {
        setMeme(result.meme);
      }
    } catch (error) {
      console.error('Meme generation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (meme) {
      navigator.clipboard.writeText(meme.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (meme) {
      try {
        await api.shareMeme(meme.id);
        alert('Meme shared! 🎉');
      } catch (error) {
        console.error('Share error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="text-gray-600 hover:text-blue-500 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <Sparkles className="w-8 h-8 text-purple-500" />
              <h1 className="text-2xl font-bold text-gray-900">Viral Meme Generator</h1>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{user.avatar_url}</div>
              <div>
                <div className="font-semibold text-sm">{user.username}</div>
                <div className="text-xs text-gray-500">{user.xp} XP</div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Turn Your Learning Into Viral Content
          </h2>
          <p className="text-gray-600">
            Share your progress with fun, relatable memes
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What are you learning?
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="e.g., Python loops, React hooks, Calculus..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>{loading ? 'Generating...' : 'Generate Meme'}</span>
            </button>
          </div>
        </div>

        {meme && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="relative h-96 flex items-center justify-center"> {/* 🟢 FIX 1: Removed bg-gray-300 to show the white background */}
              <img
                src={meme.image_url}
                alt="Generated meme"
                className="w-full h-full object-contain"
              />

              <div className="absolute bottom-0 w-full flex justify-center p-6">
                <div className="bg-black/70 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-white whitespace-pre-line text-center">
                    {meme.text}
                  </p>
                </div>
              </div>

            </div>

            <div className="p-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  {meme.shares} shares
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleCopy}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {!meme && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎨</div>
            <p className="text-gray-500">
              Enter a topic and generate your first viral meme!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}