'use client';

import { BookOpen } from 'lucide-react';

export default function LearningPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Learning</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <BookOpen className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Model UN Training</h3>
          <p className="text-gray-600 text-sm mb-4">Not Started</p>
          <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
            Start Course →
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <BookOpen className="w-8 h-8 text-green-600 mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Debate Training</h3>
          <p className="text-gray-600 text-sm mb-4">Not Started</p>
          <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
            Start Course →
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <BookOpen className="w-8 h-8 text-purple-600 mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Public Speaking</h3>
          <p className="text-gray-600 text-sm mb-4">Not Started</p>
          <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
            Start Course →
          </button>
        </div>
      </div>

      <div className="bg-gray-50 p-8 rounded-lg text-center">
        <p className="text-gray-600">Enroll in courses to get started with your learning journey.</p>
      </div>
    </div>
  );
}
