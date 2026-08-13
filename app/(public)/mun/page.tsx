'use client';

import { useState, useEffect } from 'react';
import { Award, Users, Calendar, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface MunSession {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  maxParticipants: number;
  _count: { applications: number };
}

export default function MUN() {
  const [sessions, setSessions] = useState<MunSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch('/api/mun/sessions');
        const data = await res.json();
        setSessions(data.sessions);
      } catch (error) {
        console.error('Failed to fetch MUN sessions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Award className="w-10 h-10 text-purple-600" />
            Model UN Platform
          </h1>
          <p className="text-gray-600 text-lg">
            Participate in simulations, develop diplomacy skills, and network with fellow delegates
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <Users className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Global Community</h3>
            <p className="text-gray-600">Connect with delegates from around the world</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <Award className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Earn Certificates</h3>
            <p className="text-gray-600">Get recognized for your achievements</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <Calendar className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Multiple Sessions</h3>
            <p className="text-gray-600">Join sessions throughout the year</p>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Sessions</h2>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading sessions...</p>
            </div>
          ) : sessions.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No active sessions</h3>
              <p className="text-gray-600 mb-6">Check back soon for upcoming MUN sessions</p>
              <Link href="/auth/login" className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700">
                Sign In to Get Notified
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sessions.map((session) => (
                <div key={session.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{session.title}</h3>
                    <p className="text-gray-600 mb-4">{session.description}</p>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{new Date(session.startDate).toLocaleDateString()} - {new Date(session.endDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>Register by {new Date(session.registrationDeadline).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{session._count?.applications || 0} / {session.maxParticipants} participants</span>
                      </div>
                    </div>

                    <Link
                      href={`/dashboard/mun/${session.id}`}
                      className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Learn More & Apply
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">1</div>
              <h3 className="font-semibold text-gray-900">Register</h3>
              <p className="text-gray-600 text-sm mt-2">Sign up for an upcoming session</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">2</div>
              <h3 className="font-semibold text-gray-900">Apply for Role</h3>
              <p className="text-gray-600 text-sm mt-2">Select your country and committee</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">3</div>
              <h3 className="font-semibold text-gray-900">Prepare</h3>
              <p className="text-gray-600 text-sm mt-2">Write position papers and research</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">4</div>
              <h3 className="font-semibold text-gray-900">Participate</h3>
              <p className="text-gray-600 text-sm mt-2">Join the simulation and delegate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
