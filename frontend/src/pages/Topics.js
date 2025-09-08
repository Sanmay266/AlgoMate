import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Clock, 
  Users, 
  ChevronRight, 
  Play,
  CheckCircle,
  Lock,
  Star,
  TrendingUp,
  Award,
  Target
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Topics = () => {
  const { user } = useAuth();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPath, setSelectedPath] = useState('fundamentals');

  const learningPaths = {
    fundamentals: {
      name: 'Fundamentals',
      description: 'Essential data structures and algorithms',
      icon: BookOpen,
      color: 'primary'
    },
    interview: {
      name: 'Interview Prep',
      description: 'Most commonly asked interview questions',
      icon: Target,
      color: 'secondary'
    },
    advanced: {
      name: 'Advanced',
      description: 'Complex algorithms and optimization',
      icon: Award,
      color: 'accent'
    }
  };

  // Enhanced mock data with more details
  const mockTopics = [
    {
      id: 1,
      title: 'Arrays & Strings',
      slug: 'arrays-strings',
      description: 'Master fundamental data structures and string manipulation techniques.',
      difficulty: 'beginner',
      estimatedTime: 120,
      completed: true,
      progress: 100,
      problemCount: 25,
      solvedCount: 25,
      path: 'fundamentals',
      prerequisites: [],
      keyTopics: ['Two Pointers', 'Sliding Window', 'String Matching'],
      popularity: 95,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Linked Lists',
      slug: 'linked-lists',
      description: 'Learn about dynamic data structures and pointer manipulation.',
      difficulty: 'beginner',
      estimatedTime: 90,
      completed: false,
      progress: 60,
      problemCount: 18,
      solvedCount: 11,
      path: 'fundamentals',
      prerequisites: [],
      keyTopics: ['Traversal', 'Reversal', 'Cycle Detection'],
      popularity: 88,
      rating: 4.6
    },
    {
      id: 3,
      title: 'Stacks & Queues',
      slug: 'stacks-queues',
      description: 'Understand LIFO and FIFO data structures and their applications.',
      difficulty: 'intermediate',
      estimatedTime: 75,
      completed: false,
      progress: 0,
      problemCount: 20,
      solvedCount: 0,
      path: 'fundamentals',
      prerequisites: ['arrays-strings'],
      keyTopics: ['Monotonic Stack', 'BFS', 'Expression Parsing'],
      popularity: 82,
      rating: 4.5
    },
    {
      id: 4,
      title: 'Binary Trees',
      slug: 'binary-trees',
      description: 'Explore tree structures, traversals, and tree-based algorithms.',
      difficulty: 'intermediate',
      estimatedTime: 150,
      completed: false,
      progress: 0,
      problemCount: 35,
      solvedCount: 0,
      path: 'interview',
      prerequisites: ['stacks-queues'],
      keyTopics: ['DFS', 'BFS', 'Tree Traversal', 'Path Problems'],
      popularity: 92,
      rating: 4.7
    },
    {
      id: 5,
      title: 'Dynamic Programming',
      slug: 'dynamic-programming',
      description: 'Master optimization problems with overlapping subproblems.',
      difficulty: 'advanced',
      estimatedTime: 200,
      completed: false,
      progress: 0,
      problemCount: 40,
      solvedCount: 0,
      path: 'advanced',
      prerequisites: ['binary-trees'],
      keyTopics: ['Memoization', 'Tabulation', '1D/2D DP', 'State Machines'],
      popularity: 89,
      rating: 4.9
    },
    {
      id: 6,
      title: 'Graphs',
      slug: 'graphs',
      description: 'Master graph representations, traversals, and graph algorithms.',
      difficulty: 'advanced',
      estimatedTime: 180,
      completed: false,
      progress: 0,
      problemCount: 30,
      solvedCount: 0,
      path: 'advanced',
      prerequisites: ['binary-trees'],
      keyTopics: ['DFS', 'BFS', 'Shortest Path', 'Topological Sort'],
      popularity: 85,
      rating: 4.6
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setTopics(mockTopics);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredTopics = topics.filter(topic => topic.path === selectedPath);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getPathColor = (path) => {
    switch (path) {
      case 'fundamentals':
        return 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20';
      case 'interview':
        return 'border-l-purple-500 bg-purple-50 dark:bg-purple-900/20';
      case 'advanced':
        return 'border-l-orange-500 bg-orange-50 dark:bg-orange-900/20';
      default:
        return 'border-l-gray-500 bg-gray-50 dark:bg-gray-800';
    }
  };

  const isTopicLocked = (topic) => {
    if (topic.prerequisites.length === 0) return false;
    return topic.prerequisites.some(prereq => {
      const prereqTopic = topics.find(t => t.slug === prereq);
      return !prereqTopic?.completed;
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6">
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-2 bg-gray-200 rounded mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">DSA Topics</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Master data structures and algorithms through structured learning paths
        </p>
      </div>

      {/* Learning Path Selector */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Choose Your Learning Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(learningPaths).map(([key, path]) => {
            const IconComponent = path.icon;
            const isSelected = selectedPath === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedPath(key)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-center mb-2">
                  <IconComponent className={`w-5 h-5 mr-2 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
                  <h3 className={`font-semibold ${isSelected ? 'text-blue-900 dark:text-blue-200' : 'text-gray-900 dark:text-white'}`}>
                    {path.name}
                  </h3>
                </div>
                <p className={`text-sm ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-300'}`}>
                  {path.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic) => {
          const isLocked = isTopicLocked(topic);
          return (
            <div 
              key={topic.id} 
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-md border-l-4 ${getPathColor(topic.path)} 
                         hover:shadow-lg transition-all duration-200 ${isLocked ? 'opacity-60' : ''}`}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mr-2">
                        {topic.title}
                      </h3>
                      {isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                      {topic.completed && <CheckCircle className="w-5 h-5 text-green-500 ml-1" />}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(topic.difficulty)}`}>
                        {topic.difficulty}
                      </span>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Star className="w-3 h-3 mr-1 fill-current text-yellow-400" />
                        <span>{topic.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {topic.description}
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {topic.solvedCount}/{topic.problemCount}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Problems</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <div className="flex items-center justify-center">
                      <Clock className="w-4 h-4 mr-1 text-gray-500" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {topic.estimatedTime}m
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Est. Time</div>
                  </div>
                </div>

                {/* Key Topics */}
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Key Concepts:</div>
                  <div className="flex flex-wrap gap-1">
                    {topic.keyTopics.slice(0, 3).map((concept, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-500 dark:text-gray-400">Progress</span>
                    <span className="font-medium text-gray-900 dark:text-white">{topic.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        topic.completed ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${topic.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Action Button */}
                <Link 
                  to={isLocked ? '#' : `/topics/${topic.slug}`}
                  className={`w-full py-2 px-4 rounded-lg transition-colors flex items-center justify-center text-sm font-medium ${
                    isLocked 
                      ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                      : topic.completed
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : topic.progress > 0
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-gray-900 dark:bg-gray-700 hover:bg-gray-800 dark:hover:bg-gray-600 text-white'
                  }`}
                  onClick={isLocked ? (e) => e.preventDefault() : undefined}
                >
                  {isLocked ? (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      <span>Locked</span>
                    </>
                  ) : topic.completed ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      <span>Review</span>
                    </>
                  ) : topic.progress > 0 ? (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      <span>Continue</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      <span>Start Learning</span>
                    </>
                  )}
                  {!isLocked && <ChevronRight className="w-4 h-4 ml-1" />}
                </Link>

                {/* Prerequisites */}
                {topic.prerequisites.length > 0 && (
                  <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                    <span>Prerequisites: </span>
                    {topic.prerequisites.map((prereq, index) => {
                      const prereqTopic = topics.find(t => t.slug === prereq);
                      return (
                        <span key={prereq} className={prereqTopic?.completed ? 'text-green-600' : 'text-red-600'}>
                          {prereqTopic?.title || prereq}
                          {index < topic.prerequisites.length - 1 && ', '}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No topics found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Try selecting a different learning path.
          </p>
        </div>
      )}
    </div>
  );
};

export default Topics;
