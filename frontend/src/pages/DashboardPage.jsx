import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { FiRefreshCw, FiAlertTriangle, FiCheckCircle, FiActivity } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line, Area } from 'recharts';
import { toast } from 'react-hot-toast';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await api.get('/dashboard/stats');
        setStats(response.data);
      } catch (error) {
        toast.error('Failed to load dashboard statistics');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid gap-6">
          {/* Loading skeletons for stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6].map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="mt-2 h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="mt-2 h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="mt-2 h-4 bg-gray-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>

          {/* Loading skeleton for charts */}
          <div className="bg-white rounded-lg p-6 h-96 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>

          {/* Loading skeleton for recent activity */}
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((_, index) => (
              <div key={index} className="flex items-start space-x-4 bg-white rounded-lg p-6 animate-pulse">
                <div className="h-8 w-8 bg-gray-200 rounded-full flex-shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <FiAlertTriangle className="h-10 w-10 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <button
          onClick={() => {
            // Refresh stats
            setLoading(true);
            api.get('/dashboard/stats')
              .then(response => setStats(response.data))
              .catch(() => toast.error('Failed to refresh'))
              .finally(() => setLoading(false));
          }}
          className="flex items-center space-x-2 p-2 bg-gray-100 rounded hover:bg-gray-200"
        >
          <FiRefreshCw className="h-4 w-4" />
          <span className="text-sm text-gray-600">Refresh</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Projects */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-3 rounded-full">
                  <FiClipboardList className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalProjects}</p>
                </div>
              </div>
              <div className="text-xs font-medium">
                {stats.pendingProjects} Pending • {stats.inProgressProjects} In Progress • {stats.completedProjects} Completed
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
                  <p className="text-2xl font-bold text-gray-900">{stats.totalTasks}</p>
                </div>
              </div>
              <div className="text-xs font-medium">
                {stats.todoTasks} Todo • {stats.inProgressTasks} In Progress • {stats.completedTasks} Completed
                {stats.overdueTasks > 0 && ` • <span className="text-red-500">${stats.overdueTasks} Overdue</span>`}
              </div>
            </div>
          </div>

          {/* Completed Tasks */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FiCheckCircle className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Completed Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.completedTasks}</p>
                </div>
              </div>
              <div className="text-xs font-medium text-gray-500">
                {Math.round((stats.completedTasks / stats.totalTasks) * 100) || 0}% Completion Rate
              </div>
            </div>
          </div>

          {/* User Progress */}
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-3 rounded-full">
                  <FiBarChart2 className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Your Progress</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.userCompletedTasks} Tasks</p>
                </div>
              </div>
              <div className="text-xs font-medium text-gray-500">
                {stats.averageProgress}% Avg Project Progress
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Project Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Pending', value: stats.pendingProjects, fill: '#3b82f6' },
                { name: 'In Progress', value: stats.inProgressProjects, fill: '#10b981' },
                { name: 'Completed', value: stats.completedProjects, fill: '#8b5cf6' }
              ]}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="value" barSize={20} radius=[4] />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Task Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Todo', value: stats.todoTasks, fill: '#6b7280' },
                { name: 'In Progress', value: stats.inProgressTasks, fill: '#f59e0b' },
                { name: 'Completed', value: stats.completedTasks, fill: '#10b981' },
                { name: 'Overdue', value: stats.overdueTasks, fill: '#ef4444' }
              ]}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="value" barSize={20} radius=[4] />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center justify-between">
          <span>Recent Activity</span>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-500">View All</a>
        </h2>
        <div className="space-y-4">
          {stats.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-4 border-t border-gray-100 first:border-t-0">
              <div className="flex-shrink-0 h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                {activity.assignedTo ? (
                  <FiActivity className="h-4 w-4 text-gray-600" />
                ) : (
                  <FiAlertTriangle className="h-4 w-4 text-gray-600" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-800">{activity.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full
                    ${activity.status === 'Todo' ? 'bg-gray-100 text-gray-500' :
                      activity.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                      activity.status === 'Completed' ? 'bg-green-100 text-green-600' :
                      'bg-red-100 text-red-600'}`}>
                  {activity.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{activity.description || 'No description'}</p>
                <div className="flex items-center space-x-3 text-xs text-gray-500">
                  {activity.assignedTo && (
                    <>
                      <img
                        src="https://via.placeholder.com/24"
                        alt="Avatar"
                        className="h-4 w-4 rounded-full"
                      />
                      <span className="ml-1">{activity.assignedTo.name}</span>
                    </>
                  )}
                  <span>
                    {activity.project && (
                      <>
                        <span className="mr-2">in </span>
                        <span className="font-medium">{activity.project.title}</span>
                      </>
                    )}
                  </span>
                  <span className="ml-3">
                    {new Date(activity.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {stats.recentActivity.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <FiActivity className="h-6 w-6 mx-auto mb-3" />
              <p>No recent activity</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;