'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Search, Filter } from 'lucide-react';

interface Publication {
  id: string;
  title: string;
  description: string;
  category: string;
  viewCount: number;
  publishedAt: string;
  author: { name: string };
}

const categories = ['RESEARCH_PAPER', 'ARTICLE', 'IDEAS_OPINIONS', 'MUN_RESOURCES'];

export default function Publications() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const query = new URLSearchParams();
        if (selectedCategory) query.append('category', selectedCategory);
        const res = await fetch(`/api/publications?${query}`);
        const data = await res.json();
        setPublications(data.publications.filter((p: any) => p.status === 'PUBLISHED'));
      } catch (error) {
        console.error('Failed to fetch publications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublications();
  }, [selectedCategory]);

  const filteredPublications = publications.filter((pub) =>
    pub.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <BookOpen className="w-10 h-10 text-blue-600" />
            Publications
          </h1>
          <p className="text-gray-600 text-lg">
            Explore research papers, articles, and resources from our community
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search publications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <button className="flex items-center gap-2 px-6 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
              <Filter size={20} />
              Filter
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === ''
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Publications Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading publications...</p>
          </div>
        ) : filteredPublications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No publications found. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPublications.map((pub) => (
              <Link
                key={pub.id}
                href={`/publications/${pub.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {pub.category.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-gray-500">{pub.viewCount} views</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{pub.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{pub.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>By {pub.author.name}</span>
                    <span>{new Date(pub.publishedAt || '').toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
