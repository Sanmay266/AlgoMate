import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Code, 
  Play, 
  Save, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Users,
  BookOpen,
  Settings,
  ExternalLink,
  Copy,
  RotateCcw
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const ProblemDetail = () => {
  const { problemId } = useParams();
  const { user } = useAuth();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [testResults, setTestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const languages = {
    javascript: {
      name: 'JavaScript',
      template: `function solution(nums, target) {
    // Write your code here
    
}`,
      extension: 'js'
    },
    python: {
      name: 'Python',
      template: `def solution(nums, target):
    # Write your code here
    pass`,
      extension: 'py'
    },
    java: {
      name: 'Java',
      template: `class Solution {
    public int[] solution(int[] nums, int target) {
        // Write your code here
        
    }
}`,
      extension: 'java'
    },
    cpp: {
      name: 'C++',
      template: `class Solution {
public:
    vector<int> solution(vector<int>& nums, int target) {
        // Write your code here
        
    }
};`,
      extension: 'cpp'
    }
  };

  useEffect(() => {
    loadProblem();
  }, [problemId]);

  useEffect(() => {
    setCode(languages[language].template);
  }, [language]);

  const loadProblem = async () => {
    try {
      setLoading(true);
      
      // Fetch specific problem details from LeetCode API
      const response = await fetch(`https://alfa-leetcode-api.onrender.com/select?titleSlug=${problemId}`);
      const data = await response.json();
      
      if (data) {
        setProblem({
          id: data.questionFrontendId,
          title: data.title,
          slug: data.titleSlug,
          difficulty: data.difficulty?.toLowerCase() || 'medium',
          content: data.content || 'Problem description loading...',
          hints: data.hints || [],
          sampleTestCase: data.sampleTestCase || '',
          exampleTestcases: data.exampleTestcases || '',
          constraints: data.constraints || '',
          topicTags: data.topicTags || [],
          companyTags: data.companyTagStats || [],
          likes: data.likes || 0,
          dislikes: data.dislikes || 0,
          acRate: data.acRate || 0,
          isPaidOnly: data.isPaidOnly || false,
          leetcodeUrl: `https://leetcode.com/problems/${problemId}/`
        });
        
        // Set initial code template
        setCode(languages[language].template);
      }
    } catch (error) {
      console.error('Error fetching problem details:', error);
      // Fallback mock data
      setProblem({
        id: '1',
        title: 'Two Sum',
        slug: problemId,
        difficulty: 'easy',
        content: `<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>

<p>You may assume that each input would have <strong><em>exactly</em> one solution</strong>, and you may not use the <em>same</em> element twice.</p>

<p>You can return the answer in any order.</p>

<p><strong>Example 1:</strong></p>
<pre><strong>Input:</strong> nums = [2,7,11,15], target = 9
<strong>Output:</strong> [0,1]
<strong>Explanation:</strong> Because nums[0] + nums[1] == 9, we return [0, 1].
</pre>`,
        hints: ['A really brute force way would be to search for all possible pairs of numbers but that would be too slow.'],
        topicTags: [{name: 'Array'}, {name: 'Hash Table'}],
        likes: 1250,
        dislikes: 45,
        acRate: 49.1,
        leetcodeUrl: `https://leetcode.com/problems/${problemId}/`
      });
    } finally {
      setLoading(false);
    }
  };

  const runCode = async () => {
    setIsRunning(true);
    
    // Simulate code execution
    setTimeout(() => {
      setTestResults({
        passed: 2,
        total: 3,
        testCases: [
          { input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]', actual: '[0,1]', passed: true },
          { input: 'nums = [3,2,4], target = 6', expected: '[1,2]', actual: '[1,2]', passed: true },
          { input: 'nums = [3,3], target = 6', expected: '[0,1]', actual: '[1,0]', passed: false }
        ]
      });
      setIsRunning(false);
      toast.success('Code executed successfully!');
    }, 2000);
  };

  const submitCode = async () => {
    toast.success('Code submitted! (Demo mode)');
  };

  const resetCode = () => {
    setCode(languages[language].template);
    setTestResults(null);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied to clipboard!');
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Problem not found</h2>
          <Link to="/problems" className="btn-primary">
            Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/problems" className="flex items-center text-gray-600 hover:text-primary-600">
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back to Problems
            </Link>
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-bold text-gray-900">
                {problem.id}. {problem.title}
              </h1>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>👍 {problem.likes}</span>
              <span>👎 {problem.dislikes}</span>
              <span>{problem.acRate?.toFixed(1)}% acceptance</span>
            </div>
            <a 
              href={problem.leetcodeUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-outline text-sm flex items-center"
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              LeetCode
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
          {/* Left Panel - Problem Description */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'description'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('hints')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'hints'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Hints ({problem.hints?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('solutions')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'solutions'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Solutions
                </button>
              </nav>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'description' && (
                <div>
                  <div 
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: problem.content }}
                  />
                  
                  {problem.topicTags?.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h3 className="text-sm font-medium text-gray-900 mb-3">Related Topics</h3>
                      <div className="flex flex-wrap gap-2">
                        {problem.topicTags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {tag.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'hints' && (
                <div className="space-y-4">
                  {problem.hints?.length > 0 ? (
                    problem.hints.map((hint, index) => (
                      <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-start">
                          <div className="bg-yellow-100 rounded-full p-1 mr-3 mt-0.5">
                            <span className="text-yellow-600 text-xs font-bold">{index + 1}</span>
                          </div>
                          <p className="text-yellow-800 text-sm">{hint}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">No hints available for this problem.</p>
                  )}
                </div>
              )}
              
              {activeTab === 'solutions' && (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Solutions</h3>
                  <p className="text-gray-600 mb-4">Solutions will be available after you submit your code.</p>
                  <button className="btn-outline">
                    Submit to unlock solutions
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="input-field text-sm"
                  >
                    {Object.entries(languages).map(([key, lang]) => (
                      <option key={key} value={key}>{lang.name}</option>
                    ))}
                  </select>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={copyCode}
                      className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded"
                      title="Copy code"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      onClick={resetCode}
                      className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded"
                      title="Reset code"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={runCode}
                    disabled={isRunning}
                    className="btn-outline text-sm flex items-center"
                  >
                    <Play className="h-4 w-4 mr-1" />
                    {isRunning ? 'Running...' : 'Run'}
                  </button>
                  <button
                    onClick={submitCode}
                    className="btn-primary text-sm flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Submit
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex-1">
              <Editor
                height="60%"
                language={language === 'cpp' ? 'cpp' : language}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  wordWrap: 'on'
                }}
              />
            </div>
            
            {/* Test Results */}
            {testResults && (
              <div className="border-t border-gray-200 p-4 max-h-40 overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">Test Results</h3>
                  <span className={`text-sm font-medium ${
                    testResults.passed === testResults.total ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {testResults.passed}/{testResults.total} passed
                  </span>
                </div>
                
                <div className="space-y-2">
                  {testResults.testCases.map((test, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      test.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">Test Case {index + 1}</span>
                        {test.passed ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <span className="text-red-600 text-xs">Failed</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-600">
                        <div>Input: {test.input}</div>
                        <div>Expected: {test.expected}</div>
                        <div>Actual: {test.actual}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetail;
