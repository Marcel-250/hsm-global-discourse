'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Loader } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // TODO: Implement password reset logic
      setSubmitted(true);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <h2 className="text-2xl font-bold text-center mb-2">Check Your Email</h2>
        <p className="text-center text-gray-600 mb-6">
          We've sent a password reset link to <strong>{email}</strong>
        </p>

        <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg text-center mb-6">
          <p className="text-gray-700 mb-4">
            Click the link in the email to reset your password.
          </p>
          <p className="text-sm text-gray-600">
            If you don't see the email, check your spam folder.
          </p>
        </div>

        <div className="text-center">
          <Link href="/auth/login" className="text-blue-600 font-semibold hover:text-blue-700">
            Back to Login
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-2">Reset Password</h2>
      <p className="text-center text-gray-600 mb-6">
        Enter your email and we'll send you a link to reset your password
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
        >
          {loading && <Loader size={20} className="animate-spin" />}
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <div className="text-center">
        <Link href="/auth/login" className="text-blue-600 font-semibold hover:text-blue-700">
          Back to Login
        </Link>
      </div>
    </>
  );
}
