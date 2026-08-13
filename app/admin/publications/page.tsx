import { FileText, Plus, Search, Filter } from 'lucide-react';

export default function AdminPublicationsPage() {
  const publications = [
    { id: '1', title: 'Model UN Best Practices', author: 'John Doe', status: 'PUBLISHED', category: 'MUN_RESOURCES', date: '2024-01-15' },
    { id: '2', title: 'Debate Strategy Guide', author: 'Jane Smith', status: 'UNDER_REVIEW', category: 'ARTICLE', date: '2024-02-01' },
    { id: '3', title: 'Public Speaking Research', author: 'Bob Wilson', status: 'DRAFT', category: 'RESEARCH_PAPER', date: '2024-02-10' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="w-8 h-8" />
            Publications Management
          </h1>
          <p className="text-gray-600 mt-1">Review and manage platform publications</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus size={20} />
          New Publication
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4 flex gap-4">
        <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-3">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search publications..."
            className="bg-transparent flex-1 py-2 focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Publications Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Author</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {publications.map((pub) => (
              <tr key={pub.id} className="hover:bg-gray-50">
                <td className="px-6 py-3 text-sm text-gray-900 font-medium">{pub.title}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{pub.author}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{pub.category}</td>
                <td className="px-6 py-3 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    pub.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                    pub.status === 'UNDER_REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {pub.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">{pub.date}</td>
                <td className="px-6 py-3 text-sm space-x-2">
                  <button className="text-blue-600 hover:text-blue-700">Review</button>
                  <button className="text-red-600 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Published</p>
          <p className="text-2xl font-bold text-gray-900">384</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Under Review</p>
          <p className="text-2xl font-bold text-yellow-600">15</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Drafts</p>
          <p className="text-2xl font-bold text-gray-900">42</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Total Views</p>
          <p className="text-2xl font-bold text-blue-600">12.4K</p>
        </div>
      </div>
    </div>
  );
}
