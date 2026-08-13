import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, FileText, BookOpen, Trophy, TrendingUp, AlertCircle } from 'lucide-react';

const statData = [
  { label: 'Total Users', value: '2,543', change: '+12.5%', icon: Users },
  { label: 'Publications', value: '384', change: '+8.2%', icon: FileText },
  { label: 'Active Courses', value: '12', change: '+2', icon: BookOpen },
  { label: 'Certificates', value: '1,247', change: '+28.4%', icon: Trophy },
];

const chartData = [
  { month: 'Jan', users: 400, submissions: 240, certificates: 80 },
  { month: 'Feb', users: 520, submissions: 290, certificates: 110 },
  { month: 'Mar', users: 680, submissions: 350, certificates: 145 },
  { month: 'Apr', users: 750, submissions: 380, certificates: 180 },
  { month: 'May', users: 920, submissions: 450, certificates: 220 },
  { month: 'Jun', users: 1100, submissions: 520, certificates: 280 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening on HSM Global Discourse.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-green-600 text-sm mt-2">{stat.change} from last month</p>
                </div>
                <Icon className="w-10 h-10 text-blue-500 opacity-20" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Platform Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#3b82f6" />
              <Line type="monotone" dataKey="submissions" stroke="#10b981" />
              <Line type="monotone" dataKey="certificates" stroke="#f59e0b" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Growth Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill="#3b82f6" />
              <Bar dataKey="submissions" fill="#10b981" />
              <Bar dataKey="certificates" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approvals */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-500" />
            Pending Approvals
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <div>
                <p className="font-medium text-gray-900">15 Publications</p>
                <p className="text-sm text-gray-600">Awaiting review</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium">Review</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <div>
                <p className="font-medium text-gray-900">8 MUN Applications</p>
                <p className="text-sm text-gray-600">Awaiting review</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium">Review</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <div>
                <p className="font-medium text-gray-900">23 Submissions</p>
                <p className="text-sm text-gray-600">Awaiting feedback</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium">Review</button>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            System Status
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-gray-700">Server Status</p>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-gray-700">Database</p>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-gray-700">API Status</p>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-gray-700">Last Sync</p>
              <p className="text-gray-600 text-sm">5 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
