import { Award, Plus } from 'lucide-react';

export default function AdminMunPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Award className="w-8 h-8" />
            MUN Sessions Management
          </h1>
          <p className="text-gray-600 mt-1">Manage Model UN sessions and committees</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus size={20} />
          New Session
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Sessions</h2>
        <div className="space-y-4">
          {[
            { name: 'UN General Assembly', status: 'Active', participants: 142, deadline: '2024-03-15' },
            { name: 'Security Council', status: 'Active', participants: 28, deadline: '2024-03-10' },
            { name: 'Economic and Social Council', status: 'Upcoming', participants: 0, deadline: '2024-03-20' },
          ].map((session) => (
            <div key={session.name} className="border rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{session.name}</p>
                <p className="text-sm text-gray-600">Participants: {session.participants}</p>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  session.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {session.status}
                </span>
                <p className="text-sm text-gray-600 mt-1">Deadline: {session.deadline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Sessions</p>
          <p className="text-2xl font-bold text-gray-900">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Participants</p>
          <p className="text-2xl font-bold text-gray-900">1,247</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Pending Applications</p>
          <p className="text-2xl font-bold text-yellow-600">23</p>
        </div>
      </div>
    </div>
  );
}
