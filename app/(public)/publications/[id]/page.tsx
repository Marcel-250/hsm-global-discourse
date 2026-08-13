'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Eye } from 'lucide-react';
import Link from 'next/link';

interface Publication {
  id: string;
  title: string;
  content: string;
  description: string;
  author: { name: string; email: string };
  category: string;
  viewCount: number;
  publishedAt: string;
  tags: string;
  pdfUrl?: string;
}

export default function PublicationDetailPage() {
  const params = useParams();
  const [publication, setPublication] = useState<Publication | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublication = async () => {
      try {
        const res = await fetch(`/api/publications/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setPublication(data);
        }
      } catch (error) {
        console.error('Failed to fetch publication:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchPublication();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!publication) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center text-gray-600">Publication not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Link */}
        <Link href="/publications" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft size={20} />
          Back to Publications
        </Link>

        {/* Publication Header */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <span className="inline-block px-4 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {publication.category.replace(/_/g, ' ')}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{publication.title}</h1>

          <div className="flex items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">By {publication.author.name}</p>
              <p className="text-sm">{publication.author.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={18} />
              <span>{publication.viewCount} views</span>
            </div>
            <div className="text-right">
              <p className="text-sm">{new Date(publication.publishedAt || '').toLocaleDateString()}</p>
            </div>
          </div>

          {/* Abstract */}
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Abstract</h2>
            <p className="text-gray-700">{publication.description}</p>
          </div>

          {/* Content */}
          <div className="mb-8 text-gray-700 leading-relaxed">
            <div dangerouslySetInnerHTML={{ __html: publication.content }} />
          </div>

          {/* Tags */}
          {publication.tags && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {publication.tags.split(',').map((tag) => (
                  <span key={tag.trim()} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* PDF Link */}
          {publication.pdfUrl && (
            <div className="mb-8">
              <a
                href={publication.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Download PDF
              </a>
            </div>
          )}
        </article>

        {/* Related Publications */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Publications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon</h3>
                <p className="text-gray-600">More publications will be available here</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
