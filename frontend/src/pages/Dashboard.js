import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/supabase';
import { 
  BookOpen, 
  Code, 
  Trophy, 
  TrendingUp, 
  Clock, 
  Target,
  CheckCircle,
  AlertCircle,
  Brain
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    topicsCompleted: 0,
    problemsSolved: 0,
    totalProblems: 0,
    streakDays: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load user progress and statistics
      const [progress, submissions] = await Promise.all([
        db.getUserProgress(user.id),
        db.getSubmissions(user.id)
      ]);

      // Calculate statistics
      const completedTopics = progress.filter(p => p.completed).length;
      const solvedProblems = submissions.filter(s => s.status === 'accepted').length;
      
      setStats({
        topicsCompleted: completedTopics,
        problemsSolved: solvedProblems,
        totalProblems: 150, // This would come from database
        streakDays: 5, // Calculate based on submission dates
        recentActivity: submissions.slice(0, 5)
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'primary' }) => (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center">
        <div className={`bg-${color}-100 p-3 rounded-lg`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  const ProgressBar = ({ value, max, label }) => {
    const percentage = (value / max) * 100;
    return (
      <div className="mb-4">
        <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
          <span>{label}</span>
          <span>{value}/{max}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Ready to continue your DSA learning journey?
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            title="Topics Completed"
            value={stats.topicsCompleted}
            subtitle="Keep learning!"
            color="primary"
          />
          <StatCard
            icon={Code}
            title="Problems Solved"
            value={stats.problemsSolved}
            subtitle={`${stats.totalProblems - stats.problemsSolved} remaining`}
            color="secondary"
          />
          <StatCard
            icon={Trophy}
            title="Current Streak"
            value={`${stats.streakDays} days`}
            subtitle="Great consistency!"
            color="accent"
          />
          <StatCard
            icon={TrendingUp}
            title="Success Rate"
            value="85%"
            subtitle="Excellent progress"
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Learning Progress</h2>
              
              <ProgressBar 
                value={stats.topicsCompleted} 
                max={15} 
                label="DSA Topics" 
              />
              <ProgressBar 
                value={stats.problemsSolved} 
                max={stats.totalProblems} 
                label="Practice Problems" 
              />
              <ProgressBar 
                value={12} 
                max={20} 
                label="Coding Challenges" 
              />

              <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                <div className="flex items-center">
                  <Brain className="h-5 w-5 text-primary-600 mr-2" />
                  <span className="font-medium text-primary-800">
                    AlgoMate Tip: Focus on understanding patterns rather than memorizing solutions!
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
            
            {stats.recentActivity.length > 0 ? (
              <div className="space-y-4">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      activity.status === 'accepted' 
                        ? 'bg-green-100' 
                        : 'bg-red-100'
                    }`}>
                      {activity.status === 'accepted' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.problems?.title || 'Problem'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No recent activity</p>
                <p className="text-sm text-gray-400">Start solving problems to see your progress!</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card hover:shadow-lg transition-shadow duration-300 cursor-pointer">
            <div className="text-center">
              <BookOpen className="h-8 w-8 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Continue Learning</h3>
              <p className="text-gray-600 text-sm">Pick up where you left off</p>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow duration-300 cursor-pointer">
            <div className="text-center">
              <Code className="h-8 w-8 text-secondary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Practice Problems</h3>
              <p className="text-gray-600 text-sm">Solve coding challenges</p>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow duration-300 cursor-pointer">
            <div className="text-center">
              <Brain className="h-8 w-8 text-accent-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Ask AlgoMate</h3>
              <p className="text-gray-600 text-sm">Get AI-powered help</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
