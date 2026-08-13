import { BookOpen, Plus } from 'lucide-react';

export default function AdminCoursesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8" />
            Courses Management
          </h1>
          <p className="text-gray-600 mt-1">Create and manage academy courses</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus size={20} />
          Create Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Model UN', 'Debate', 'Public Speaking'].map((course) => (
          <div key={course} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900">{course}</h3>
            <div className="mt-4 space-y-2 text-gray-600">
              <p>Lessons: 12</p>
              <p>Students: 245</p>
              <p>Completion: 78%</p>
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
              Manage
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3 text-sm text-gray-600">
          <p>✓ 12 new lesson views in the last hour</p>
          <p>✓ 3 new course enrollments</p>
          <p>✓ 5 assignments submitted</p>
        </div>
      </div>
    </div>
  );
}
