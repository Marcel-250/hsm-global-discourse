'use client';

export default function Events() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Events</h1>
      <p className="text-lg text-gray-600 mb-12">
        Discover upcoming events and opportunities
      </p>

      <div className="bg-gray-50 p-8 rounded-lg text-center">
        <p className="text-gray-600 mb-4">No upcoming events at this time. Check back soon!</p>
      </div>
    </div>
  );
}
