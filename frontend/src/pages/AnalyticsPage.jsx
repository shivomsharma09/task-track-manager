import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { FiBarChart2, FiPieChart, FiTrendingUp, FiUsers, FiClock, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'react-hot-toast';

const AnalyticsPage = () => {
  const { user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month'); // week, month, quarter, year

  // Only admin can access analytics
  if (user.role !== 'admin') {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <FiUsers className="h-10 w-10 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You don't have permission to access analytics</p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/dashboard/stats?timeRange=${timeRange}`);
        setAnalyticsData(response.data);
      } catch (error) {
        toast.error('Failed to load analytics data');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [user, timeRange]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          {/* Loading skeletons for charts */}
          <div className="grid gap-6">
            <div className="bg-white rounded-lg p-6 animate-pulse">
              <div className="h-96 w-full"></div>
            </div>
            <div className="bg-white rounded-lg p-6 animate-pulse">
              <div className="h-96 w-full"></div>
            </div>
          </div>

          {/* Loading skeletons for metrics */}
          <div className="grid gap-4">
            {[1, 2, 3, 4].map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <FiAlertTriangle className="h-10 w-10 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No analytics data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Total Projects */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-3 rounded-full">
                  <FiClipboardList className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalProjects}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Total Tasks */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <FiActivity className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalTasks}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Completion Rate */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FiCheckCircle className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Completion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round((analyticsData.completedTasks / analyticsData.totalTasks) * 100) || 0}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overdue Tasks */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-red-100 p-3 rounded-full">
                  <FiAlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Overdue Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.overdueTasks}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Project Status Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Week 1', pending: 5, inProgress: 8, completed: 3 },
                { name: 'Week 2', pending: 3, inProgress: 10, completed: 7 },
                { name: 'Week 3', pending: 2, inProgress: 6, completed: 12 },
                { name: 'Week 4', pending: 1, inProgress: 4, completed: 15 }
              ]}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="pending" barSize={15} radius=[4] fill="#3b82f6" />
                <Bar dataKey="inProgress" barSize={15} radius=[4] fill="#10b981" />
                <Bar dataKey="completed" barSize={15} radius=[4] fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Task Distribution by Priority</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120>
                  <Cell data={[
                    { name: 'High', value: analyticsData.highPriorityTasks || 10, fill: '#ef4444' },
                    { name: 'Medium', value: analyticsData.mediumPriorityTasks || 25, fill: '#f59e0b' },
                    { name: 'Low', value: analyticsData.lowPriorityTasks || 15, fill: '#10b981' }
                  ]} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="bg-white rounded-lg p-6 shadow-sm mt-8">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Team Performance</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tasks Assigned</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completion Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Overdue</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((memberIndex) => (
                <tr key={memberIndex} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full flex items-center justify-center bg-blue-100">
                        <FiUsers className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Team Member {memberIndex}</p>
                        <p className="text-sm text-gray-500">member{memberIndex}@example.com</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {(memberIndex + 1) * 3}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {(memberIndex + 1) * 2}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full
                      ${memberIndex % 2 === 0 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}>
                      ${Math.round(((memberIndex + 1) * 2) / ((memberIndex + 1) * 3) * 100)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {memberIndex % 3 === 0 ? 1 : 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;