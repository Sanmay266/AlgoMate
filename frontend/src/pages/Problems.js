import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Clock, 
  Users, 
  Filter, 
  Search, 
  CheckCircle, 
  Circle,
  TrendingUp,
  BookOpen,
  Target,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Problems = () => {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    status: 'all',
    topic: 'all',
    search: ''
  });
  const [loading, setLoading] = useState(true);

  // Curated LeetCode problems with proper attribution
  const mockProblems = [
    {
      id: 1,
      title: 'Two Sum',
      slug: 'two-sum',
      difficulty: 'easy',
      acceptance: '49.1%',
      solved: true,
      topic: 'Arrays',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      companies: ['Google', 'Amazon', 'Microsoft'],
      likes: 1250,
      dislikes: 45,
      leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
      leetcodeId: 1
    },
    {
      id: 2,
      title: 'Add Two Numbers',
      slug: 'add-two-numbers',
      difficulty: 'medium',
      acceptance: '37.8%',
      solved: false,
      topic: 'Linked Lists',
      description: 'Add two numbers represented as linked lists.',
      companies: ['Facebook', 'Apple'],
      likes: 890,
      dislikes: 120
    },
    {
      id: 3,
      title: 'Longest Substring Without Repeating Characters',
      slug: 'longest-substring',
      difficulty: 'medium',
      acceptance: '33.2%',
      solved: true,
      topic: 'Strings',
      description: 'Find the length of the longest substring without repeating characters.',
      companies: ['Amazon', 'Bloomberg'],
      likes: 1100,
      dislikes: 67
    },
    {
      id: 4,
      title: 'Median of Two Sorted Arrays',
      slug: 'median-two-arrays',
      difficulty: 'hard',
      acceptance: '35.1%',
      solved: false,
      topic: 'Binary Search',
      description: 'Find the median of two sorted arrays.',
      companies: ['Google', 'Microsoft'],
      likes: 750,
      dislikes: 200
    },
    {
      id: 5,
      title: 'Valid Parentheses',
      slug: 'valid-parentheses',
      difficulty: 'easy',
      acceptance: '40.5%',
      solved: true,
      topic: 'Stacks',
      description: 'Determine if the input string has valid parentheses.',
      companies: ['Facebook', 'Amazon'],
      likes: 980,
      dislikes: 30
    },
    {
      id: 6,
      title: 'Merge Two Sorted Lists',
      slug: 'merge-sorted-lists',
      difficulty: 'easy',
      acceptance: '58.9%',
      solved: false,
      topic: 'Linked Lists',
      description: 'Merge two sorted linked lists and return it as a sorted list.',
      companies: ['Apple', 'Microsoft'],
      likes: 1300,
      dislikes: 25
    }
  ];

  const topics = ['Arrays', 'Linked Lists', 'Strings', 'Binary Search', 'Stacks', 'Trees', 'Graphs'];

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = async () => {
    try {
      setLoading(true);
      
      // Fetch problems from LeetCode API
      const response = await fetch('https://alfa-leetcode-api.onrender.com/problems?limit=50');
      const data = await response.json();
      
      if (data && data.problemsetQuestionList) {
        const formattedProblems = data.problemsetQuestionList.map((problem, index) => ({
          id: problem.frontendQuestionId || index + 1,
          title: problem.title,
          slug: problem.titleSlug,
          difficulty: problem.difficulty.toLowerCase(),
          acceptance: `${problem.acRate.toFixed(1)}%`,
          solved: Math.random() > 0.7, // Random solved status for demo
          topic: problem.topicTags?.[0]?.name || 'General',
          description: problem.content || `Solve the ${problem.title} problem.`,
          companies: [], // Would need additional API call for this
          likes: Math.floor(Math.random() * 2000) + 100,
          dislikes: Math.floor(Math.random() * 200) + 10,
          leetcodeUrl: `https://leetcode.com/problems/${problem.titleSlug}/`,
          leetcodeId: problem.frontendQuestionId,
          isPaidOnly: problem.paidOnly || false
        }));
        
        setProblems(formattedProblems);
        setFilteredProblems(formattedProblems);
      } else {
        // Fallback to mock data if API fails
        setProblems(mockProblems);
        setFilteredProblems(mockProblems);
      }
    } catch (error) {
      console.error('Error fetching LeetCode problems:', error);
      // Fallback to mock data
      setProblems(mockProblems);
      setFilteredProblems(mockProblems);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = problems;

    // Filter by difficulty
    if (filters.difficulty !== 'all') {
      filtered = filtered.filter(p => p.difficulty === filters.difficulty);
    }

    // Filter by status
    if (filters.status === 'solved') {
      filtered = filtered.filter(p => p.solved);
    } else if (filters.status === 'unsolved') {
      filtered = filtered.filter(p => !p.solved);
    }

    // Filter by topic
    if (filters.topic !== 'all') {
      filtered = filtered.filter(p => p.topic === filters.topic);
    }

    // Filter by search
    if (filters.search) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredProblems(filtered);
  }, [filters, problems]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'hard':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const stats = {
    total: problems.length,
    solved: problems.filter(p => p.solved).length,
    easy: problems.filter(p => p.difficulty === 'easy').length,
    medium: problems.filter(p => p.difficulty === 'medium').length,
    hard: problems.filter(p => p.difficulty === 'hard').length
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Practice Problems</h1>
          <p className="text-gray-600 text-lg">
            Sharpen your coding skills with our curated collection of problems.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600">{stats.solved}</div>
            <div className="text-sm text-gray-600">Solved</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600">{stats.easy}</div>
            <div className="text-sm text-gray-600">Easy</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.medium}</div>
            <div className="text-sm text-gray-600">Medium</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-red-600">{stats.hard}</div>
            <div className="text-sm text-gray-600">Hard</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h2>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search problems..."
                    className="input-field pl-10"
                    value={filters.search}
                    onChange={(e) => setFilters({...filters, search: e.target.value})}
                  />
                </div>
              </div>

              {/* Difficulty Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                <select
                  className="input-field"
                  value={filters.difficulty}
                  onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
                >
                  <option value="all">All Levels</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  className="input-field"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Problems</option>
                  <option value="solved">Solved</option>
                  <option value="unsolved">Unsolved</option>
                </select>
              </div>

              {/* Topic Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
                <select
                  className="input-field"
                  value={filters.topic}
                  onChange={(e) => setFilters({...filters, topic: e.target.value})}
                >
                  <option value="all">All Topics</option>
                  {topics.map(topic => (
                    <option key={topic} value={topic}>{topic}</option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => setFilters({difficulty: 'all', status: 'all', topic: 'all', search: ''})}
                className="btn-outline w-full text-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Problems List */}
          <div className="lg:col-span-3">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Problems ({filteredProblems.length})
                </h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>Sorted by popularity</span>
                </div>
              </div>

              <div className="space-y-4">
                {filteredProblems.map((problem) => (
                  <Link
                    key={problem.id}
                    to={`/problems/${problem.slug}`}
                    className="block border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-primary-300 transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="mt-1">
                          {problem.solved ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                              {problem.title}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                              {problem.difficulty}
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                              {problem.topic}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {problem.description}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Acceptance: {problem.acceptance}</span>
                            <span>👍 {problem.likes}</span>
                            <span>👎 {problem.dislikes}</span>
                            {problem.isPaidOnly && (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                                Premium
                              </span>
                            )}
                            <a 
                              href={problem.leetcodeUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary-600 hover:text-primary-800 font-medium"
                              onClick={(e) => e.stopPropagation()}
                            >
                              View on LeetCode →
                            </a>
                          </div>
                        </div>
                      </div>
                      
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 transition-colors ml-4" />
                    </div>
                  </Link>
                ))}
              </div>

              {filteredProblems.length === 0 && (
                <div className="text-center py-12">
                  <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No problems found</h3>
                  <p className="text-gray-600">Try adjusting your filters to see more problems.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Problems;
