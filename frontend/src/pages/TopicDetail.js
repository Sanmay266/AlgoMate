import React from 'react';
import { useParams } from 'react-router-dom';
import { BookOpen, Clock, CheckCircle } from 'lucide-react';

const TopicDetail = () => {
  const { topicId } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card">
          <div className="flex items-center mb-6">
            <BookOpen className="h-8 w-8 text-primary-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Topic: {topicId}</h1>
              <p className="text-gray-600">Interactive learning content coming soon...</p>
            </div>
          </div>
          
          <div className="bg-primary-50 p-4 rounded-lg">
            <p className="text-primary-800">
              This page will contain interactive explanations, visualizations, and examples for the selected DSA topic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
