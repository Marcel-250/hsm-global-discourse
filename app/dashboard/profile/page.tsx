'use client';

import { useSession } from 'next-auth/react';
import { User, Mail, MapPin, BookOpen, Award } from 'lucide-react';

export default function ProfilePage() {
  const { data: session } = useSession();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="text-center mb-6">
            <img
              src={session?.user?.image || 'https://via.placeholder.com/100'}
              alt="Profile"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-900">{session?.user?.name}</h2>
            <p className="text-gray-600 text-sm mt-1">{session?.user?.email}</p>
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
            Edit Profile
          </button>
        </div>

        {/* Profile Information */}
        <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <Mail size={20} className="text-gray-400" />
                <span className="text-gray-600">{session?.user?.email}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  disabled
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                placeholder="Tell us about yourself"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-24"
                disabled
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <input
                  type="text"
                  placeholder="Country"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">School/University</label>
                <input
                  type="text"
                  placeholder="Institution"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Section */}
      <div className="mt-8 bg-white p-8 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Achievements</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-6 rounded-lg text-center">
            <Award className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <p className="text-gray-600 text-sm">Certificates</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">0</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg text-center">
            <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <p className="text-gray-600 text-sm">Courses Completed</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">0</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg text-center">
            <User className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-gray-600 text-sm">Profile Views</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
