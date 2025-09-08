import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Mail, 
  Settings, 
  Trophy, 
  Target, 
  Calendar, 
  TrendingUp, 
  Award, 
  Clock, 
  CheckCircle, 
  Zap, 
  Star, 
  Code, 
  BookOpen, 
  Activity,
  Edit3,
  Save,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    github: user?.github || '',
    linkedin: user?.linkedin || ''
  });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user statistics - in real app, fetch from API
  const mockStats = {
    totalProblems: 247,
    solvedProblems: 89,
    easyProblems: 45,
    mediumProblems: 32,
    hardProblems: 12,
    currentStreak: 7,
    longestStreak: 23,
    totalSubmissions: 156,
    acceptanceRate: 67.3,
    favoriteLanguage: 'JavaScript',
    totalTimeSpent: 2847, // minutes
    rank: 1247,
    points: 3420,
    badges: [
      { id: 1, name: 'First Problem', description: 'Solved your first problem', earned: true, icon: '🎯' },
      { id: 2, name: 'Week Warrior', description: '7-day solving streak', earned: true, icon: '🔥' },
      { id: 3, name: 'Array Master', description: 'Solved 20 array problems', earned: true, icon: '📊' },
      { id: 4, name: 'Speed Demon', description: 'Solved a problem in under 5 minutes', earned: false, icon: '⚡' },
      { id: 5, name: 'Consistency King', description: '30-day solving streak', earned: false, icon: '👑' }
    ],
    recentActivity: [
      { date: '2024-01-15', problems: 3, timeSpent: 45 },
      { date: '2024-01-14', problems: 2, timeSpent: 32 },
      { date: '2024-01-13', problems: 4, timeSpent: 67 },
      { date: '2024-01-12', problems: 1, timeSpent: 23 },
      { date: '2024-01-11', problems: 2, timeSpent: 41 },
      { date: '2024-01-10', problems: 3, timeSpent: 52 },
      { date: '2024-01-09', problems: 2, timeSpent: 38 }
    ],
    topicProgress: [
      { name: 'Arrays & Strings', solved: 25, total: 30, percentage: 83 },
      { name: 'Linked Lists', solved: 15, total: 20, percentage: 75 },
      { name: 'Trees & Graphs', solved: 18, total: 35, percentage: 51 },
      { name: 'Dynamic Programming', solved: 8, total: 25, percentage: 32 },
      { name: 'Sorting & Searching', solved: 12, total: 18, percentage: 67 }
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats(mockStats);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSaveProfile = async () => {
    try {
      await updateProfile(profileData);
      setEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg p-6 mb-6">
                  <div className="h-24 w-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg p-4">
                      <div className="h-8 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Profile</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your progress and manage your account
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {user?.name || 'Anonymous User'}
                </h2>
                <p className="text-gray-600 dark:text-gray-300">{user?.email}</p>
                <div className="flex items-center justify-center mt-2">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Rank #{stats?.rank || 'N/A'}
                  </span>
                </div>
              </div>

              {editing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Bio
                    </label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveProfile}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 flex items-center justify-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-center mb-4">
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {profileData.bio || 'No bio added yet.'}
                    </p>
                  </div>
                  <button
                    onClick={() => setEditing(true)}
                    className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </button>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Badges
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {stats?.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-lg border text-center ${
                      badge.earned
                        ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800'
                        : 'bg-gray-50 border-gray-200 dark:bg-gray-700 dark:border-gray-600 opacity-60'
                    }`}
                  >
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <div className="text-xs font-medium text-gray-900 dark:text-white">
                      {badge.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Statistics */}
          <div className="lg:col-span-2">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <div className="flex items-center">
                  <Target className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats?.solvedProblems}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Solved</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <div className="flex items-center">
                  <Zap className="w-8 h-8 text-orange-600 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats?.currentStreak}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Day Streak</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <div className="flex items-center">
                  <Trophy className="w-8 h-8 text-yellow-600 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats?.points}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Points</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-green-600 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats?.acceptanceRate}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Acceptance</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Problem Breakdown */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2" />
                Problem Breakdown
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{stats?.easyProblems}</div>
                  <div className="text-sm text-green-700 dark:text-green-300">Easy</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">{stats?.mediumProblems}</div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300">Medium</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{stats?.hardProblems}</div>
                  <div className="text-sm text-red-700 dark:text-red-300">Hard</div>
                </div>
              </div>
            </div>

            {/* Topic Progress */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Topic Progress
              </h3>
              <div className="space-y-4">
                {stats?.topicProgress.map((topic, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {topic.name}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {topic.solved}/{topic.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${topic.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {stats?.recentActivity.map((day, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 dark:text-white">{day.date}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {day.problems} problems
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-blue-500 mr-1" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {day.timeSpent}m
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
