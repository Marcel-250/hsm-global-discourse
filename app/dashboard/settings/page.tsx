'use client';

import { Bell, Lock, Shield, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

      <div className="space-y-6">
        {/* Notifications */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-start gap-4">
            <Bell className="w-6 h-6 text-blue-600 mt-2" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Notifications</h3>
              <p className="text-gray-600 text-sm mb-4">Manage your notification preferences</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
                Edit Notifications →
              </button>
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-start gap-4">
            <Lock className="w-6 h-6 text-green-600 mt-2" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Password</h3>
              <p className="text-gray-600 text-sm mb-4">Change your password</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
                Change Password →
              </button>
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-purple-600 mt-2" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Privacy</h3>
              <p className="text-gray-600 text-sm mb-4">Manage your privacy settings</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 text-sm">
                Privacy Settings →
              </button>
            </div>
          </div>
        </div>

        {/* Delete Account */}
        <div className="bg-red-50 border-2 border-red-200 p-8 rounded-lg">
          <div className="flex items-start gap-4">
            <Trash2 className="w-6 h-6 text-red-600 mt-2" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-900 mb-2">Delete Account</h3>
              <p className="text-red-800 text-sm mb-4">Permanently delete your account and all data</p>
              <button className="text-red-600 font-semibold hover:text-red-700 text-sm">
                Delete Account →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
