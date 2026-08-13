import { CheckSquare, Filter, Search } from 'lucide-react';

export default function AdminSubmissionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <CheckSquare className="w-8 h-8" />
          Submissions Management
        </h1>
        <p className="text-gray-600 mt-1">Review and manage student submissions</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4 flex gap-4">
        <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-3">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search submissions..."
            className="bg-transparent flex-1 py-2 focus:outline-none"
          />
        </div>
        <select className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
          <option>All Status</option>
          <option>Draft</option>
          <option>Submitted</option>
          <option>Under Review</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
          <Filter size={20} />
        </button>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Student</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Assignment</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              { student: 'John Doe', assignment: 'MUN Position Paper', category: 'MUN', status: 'Under Review', date: '2024-02-10' },
              { student: 'Jane Smith', assignment: 'Debate Speech', category: 'DEBATE', status: 'Approved', date: '2024-02-09' },
              { student: 'Bob Wilson', assignment: 'Public Speaking', category: 'PUBLIC_SPEAKING', status: 'Submitted', date: '2024-02-08' },
              { student: 'Alice Brown', assignment: 'Research Paper', category: 'MUN', status: 'Draft', date: '2024-02-07' },
            ].map((submission, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-6 py-3 text-sm text-gray-900">{submission.student}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{submission.assignment}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{submission.category}</td>
                <td className="px-6 py-3 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    submission.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    submission.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                    submission.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {submission.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">{submission.date}</td>
                <td className="px-6 py-3 text-sm space-x-2">
                  <button className="text-blue-600 hover:text-blue-700">Review</button>
                  <button className="text-green-600 hover:text-green-700">Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Total</p>
          <p className="text-2xl font-bold text-gray-900">287</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-600">23</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Approved</p>
          <p className="text-2xl font-bold text-green-600">198</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Rejected</p>
          <p className="text-2xl font-bold text-red-600">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Avg. Score</p>
          <p className="text-2xl font-bold text-blue-600">82/100</p>
        </div>
      </div>
    </div>
  );
}
