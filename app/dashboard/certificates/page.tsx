'use client';

import { Award } from 'lucide-react';

export default function CertificatesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Certificates</h1>
      <div className="bg-white p-8 rounded-lg shadow-sm text-center">
        <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600 mb-4">You haven't earned any certificates yet.</p>
        <p className="text-gray-600 text-sm">Complete courses and submit your work to earn certificates!</p>
      </div>
    </div>
  );
}
