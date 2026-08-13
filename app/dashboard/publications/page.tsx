'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Plus, Edit, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';

interface Publication {
  id: string;
  title: string;
  description: string;
  status: string;
  category: string;
  viewCount: number;
  createdAt: string;
}

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const res = await fetch('/api/publications?skip=0&take=20');
        const data = await res.json();
        setPublications(data.publications);
      } catch (error) {
        console.error('Failed to fetch publications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublications();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this publication?')) return;

    try {
      const res = await fetch(`/api/publications/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPublications(publications.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error('Failed to delete publication:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8" />
            My Publications
          </h1>
          <p className="text-gray-600 mt-1">Manage your research papers and articles</p>
        </div>
        <Link
          href="/dashboard/publications/create"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={20} />
          Create Publication
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : publications.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No publications yet</h3>
          <p className="text-gray-600 mb-6">Start sharing your research and articles with our community</p>
          <Link
            href="/dashboard/publications/create"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Your First Publication
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Views</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {publications.map((pub) => (
                <tr key={pub.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{pub.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{pub.category.replace(/_/g, ' ')}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      pub.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                      pub.status === 'UNDER_REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {pub.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 flex items-center gap-1">
                    <Eye size={16} />
                    {pub.viewCount}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(pub.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm space-x-3">
                    <Link href={`/dashboard/publications/${pub.id}/edit`} className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                      <Edit size={16} /> Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(pub.id)}
                      className="text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Publications</p>
          <p className="text-2xl font-bold text-gray-900">{publications.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Published</p>
          <p className="text-2xl font-bold text-green-600">
            {publications.filter((p) => p.status === 'PUBLISHED').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Under Review</p>
          <p className="text-2xl font-bold text-yellow-600">
            {publications.filter((p) => p.status === 'UNDER_REVIEW').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Views</p>
          <p className="text-2xl font-bold text-blue-600">
            {publications.reduce((sum, p) => sum + (p.viewCount || 0), 0)}
          </p>
        </div>
      </div>
    </div>
  );
}
