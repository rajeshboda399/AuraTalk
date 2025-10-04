import { useState, useEffect } from 'react';
import { User, Squad, LeaderboardEntry } from '../types';
import { api } from '../api';
import { Users, Trophy, ArrowLeft, Plus, Zap, Flame } from 'lucide-react';

interface SquadsProps {
  user: User;
  onNavigate: (page: string) => void;
}

export default function Squads({ user, onNavigate }: SquadsProps) {
  const [squads, setSquads] = useState<Squad[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSquadName, setNewSquadName] = useState('');
  const [newSquadDesc, setNewSquadDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'squads' | 'leaderboard'>('squads');

  useEffect(() => {
    loadSquads();
    loadLeaderboard();
  }, []);

  const loadSquads = async () => {
    try {
      const result = await api.getSquads();
      if (result.success) {
        setSquads(result.squads);
      }
    } catch (error) {
      console.error('Load squads error:', error);
    }
  };

  const loadLeaderboard = async () => {
    try {
      const result = await api.getGlobalLeaderboard();
      if (result.success) {
        setLeaderboard(result.leaderboard);
      }
    } catch (error) {
      console.error('Load leaderboard error:', error);
    }
  };

  const handleCreateSquad = async () => {
    if (!newSquadName.trim()) return;

    setLoading(true);
    try {
      const result = await api.createSquad(newSquadName, newSquadDesc, user.id);
      if (result.success) {
        setSquads([result.squad, ...squads]);
        setShowCreateModal(false);
        setNewSquadName('');
        setNewSquadDesc('');
      }
    } catch (error) {
      console.error('Create squad error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinSquad = async (squadId: string) => {
    try {
      const result = await api.joinSquad(squadId, user.id);
      if (result.success) {
        alert('Successfully joined squad! 🎉');
        loadSquads();
      }
    } catch (error) {
      console.error('Join squad error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Users className="w-8 h-8 text-blue-500" />
              <h1 className="text-2xl font-bold text-gray-900">Study Squads</h1>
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

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setView('squads')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                view === 'squads'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Squads
            </button>
            <button
              onClick={() => setView('leaderboard')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                view === 'leaderboard'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Leaderboard
            </button>
          </div>

          {view === 'squads' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Create Squad</span>
            </button>
          )}
        </div>

        {view === 'squads' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {squads.map((squad) => (
              <div
                key={squad.id}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{squad.name}</h3>
                    <p className="text-sm text-gray-600">{squad.description}</p>
                  </div>
                  <Users className="w-6 h-6 text-blue-500" />
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Members</span>
                    <span className="font-semibold">{squad.member_count}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total XP</span>
                    <span className="font-semibold text-blue-500">{squad.total_xp}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleJoinSquad(squad.id)}
                  className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Join Squad
                </button>
              </div>
            ))}
          </div>
        )}

        {view === 'leaderboard' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                <Trophy className="w-7 h-7 text-yellow-500" />
                <span>Global Leaderboard</span>
              </h2>
            </div>

            <div className="divide-y divide-gray-200">
              {leaderboard.map((entry) => (
                <div
                  key={entry.rank}
                  className={`p-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${
                    entry.rank <= 3 ? 'bg-yellow-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      entry.rank === 1 ? 'bg-yellow-400 text-white' :
                      entry.rank === 2 ? 'bg-gray-300 text-gray-800' :
                      entry.rank === 3 ? 'bg-orange-400 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {entry.rank}
                    </div>
                    <div className="text-3xl">{entry.avatar_url}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{entry.username}</div>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          <span>{entry.xp} XP</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Flame className="w-4 h-4 text-orange-500" />
                          <span>{entry.streak} days</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {entry.rank <= 3 && (
                    <Trophy className={`w-6 h-6 ${
                      entry.rank === 1 ? 'text-yellow-400' :
                      entry.rank === 2 ? 'text-gray-400' :
                      'text-orange-400'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Create New Squad</h3>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Squad Name
                </label>
                <input
                  type="text"
                  value={newSquadName}
                  onChange={(e) => setNewSquadName(e.target.value)}
                  placeholder="Enter squad name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newSquadDesc}
                  onChange={(e) => setNewSquadDesc(e.target.value)}
                  placeholder="What's your squad about?"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSquad}
                disabled={loading || !newSquadName.trim()}
                className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Creating...' : 'Create Squad'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
