import React from 'react';
import { Link } from 'react-router-dom';
import { FiLogOut, FiUsers, FiBarChart2, FiBriefcase, FiHome, FiClipboardList, FiMenu } from 'react-icons/fi';

const Sidebar = ({ user, onToggleSidebar, logout }) => {
  return (
    <div className="flex flex-col h-full p-4 space-y-6">
      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
        <FiBriefcase className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Team Task Manager</h3>
      </div>

      <button
        onClick={onToggleSidebar}
        className="flex items-center w-full p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <FiMenu className="h-4 w-4 mr-3" />
        <span>Toggle Menu</span>
      </button>

      <nav className="flex-1 flex flex-col space-y-2">
        <Link
          to="/dashboard"
          className={`flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors
                   ${window.location.pathname === '/dashboard' ? 'bg-blue-50 text-blue-600' : ''}`}
        >
          <FiHome className="h-4 w-4 mr-3" />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/projects"
          className={`flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors
                   ${window.location.pathname.startsWith('/projects') ? 'bg-blue-50 text-blue-600' : ''}`}
        >
          <FiClipboardList className="h-4 w-4 mr-3" />
          <span>Projects</span>
        </Link>

        <Link
          to="/tasks"
          className={`flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors
                   ${window.location.pathname === '/tasks' ? 'bg-blue-50 text-blue-600' : ''}`}
        >
          <FiClipboardList className="h-4 w-4 mr-3" />
          <span>Tasks</span>
        </Link>

        {user.role === 'admin' && (
          <>
            <Link
              to="/team"
              className={`flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors
                       ${window.location.pathname === '/team' ? 'bg-blue-50 text-blue-600' : ''}`}
            >
              <FiUsers className="h-4 w-4 mr-3" />
              <span>Team</span>
            </Link>

            <Link
              to="/analytics"
              className={`flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors
                       ${window.location.pathname === '/analytics' ? 'bg-blue-50 text-blue-600' : ''}`}
            >
              <FiBarChart2 className="h-4 w-4 mr-3" />
              <span>Analytics</span>
            </Link>
          </>
        )}

        <Link
          to="/profile"
          className="flex items-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <FiUsers className="h-4 w-4 mr-3" />
          <span>Profile</span>
        </Link>
      </nav>

      <div className="flex items-center p-3 text-center text-sm text-gray-500">
        <img
          src="https://via.placeholder.com/32"
          alt="User avatar"
          className="h-8 w-8 rounded-full mr-3"
        />
        <div>
          <p className="font-medium">{user.name}</p>
          <p className="capitalize">{user.role}</p>
        </div>
      </div>

      <button
        onClick={logout}
        className="w-full flex items-center justify-center p-3 text-left text-gray-600 hover:bg-gray-100 rounded-lg transition-colors mt-auto"
      >
        <FiLogOut className="h-4 w-4 mr-3" />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;