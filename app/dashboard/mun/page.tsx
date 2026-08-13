'use client';

import { Globe2 } from 'lucide-react';

export default function MUNPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Model UN</h1>
      <div className="bg-blue-50 border-2 border-blue-200 p-8 rounded-lg text-center mb-8">
        <Globe2 className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">No Active Sessions</h2>
        <p className="text-gray-600 mb-6">Check back soon for upcoming Model UN sessions to apply for.</p>
      </div>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Your Applications</h3>
        <p className="text-gray-600">You haven't applied for any sessions yet.</p>
      </div>
    </div>
  );
}
