'use client';

import { ReactNode } from 'react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <Link href="/" className="block text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-600">HSM</h1>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
