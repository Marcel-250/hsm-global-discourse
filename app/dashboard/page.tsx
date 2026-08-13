'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Award, BookOpen, FileText, Globe2, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Welcome back, {session?.user?.name}!
      </h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Certificates Earned</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
            </div>
            <Award className="w-12 h-12 text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Courses Enrolled</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
            </div>
            <BookOpen className="w-12 h-12 text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Submissions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
            </div>
            <FileText className="w-12 h-12 text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">MUN Applications</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
            </div>
            <Globe2 className="w-12 h-12 text-orange-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Link href="/dashboard/learning" className="bg-blue-50 border-2 border-blue-200 p-8 rounded-lg hover:border-blue-400 transition cursor-pointer">
          <BookOpen className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Continue Learning</h3>
          <p className="text-gray-600">
            Explore courses in Model UN, Debate, and Public Speaking
          </p>
        </Link>

        <Link href="/dashboard/mun" className="bg-green-50 border-2 border-green-200 p-8 rounded-lg hover:border-green-400 transition cursor-pointer">
          <Globe2 className="w-8 h-8 text-green-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">MUN Preparation</h3>
          <p className="text-gray-600">
            Apply for and prepare for Model UN sessions
          </p>
        </Link>

        <Link href="/dashboard/profile" className="bg-purple-50 border-2 border-purple-200 p-8 rounded-lg hover:border-purple-400 transition cursor-pointer">
          <TrendingUp className="w-8 h-8 text-purple-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Build Your Portfolio</h3>
          <p className="text-gray-600">
            Create your academic profile and showcase your achievements
          </p>
        </Link>

        <Link href="/dashboard/publications" className="bg-orange-50 border-2 border-orange-200 p-8 rounded-lg hover:border-orange-400 transition cursor-pointer">
          <FileText className="w-8 h-8 text-orange-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Share Publications</h3>
          <p className="text-gray-600">
            Upload and share your research papers and ideas
          </p>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <p className="text-gray-600">No activity yet. Start exploring the platform!</p>
      </div>
    </div>
  );
}
