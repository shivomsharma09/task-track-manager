import React from 'react';
import { FiMoon, FiSun, FiBell, FiSearch } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ user, onToggleSidebar, logout }) => {
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <header className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded hover:bg-gray-100"
        >
          <FiMenu className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Team Task Manager</h1>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <FiBell className="h-5 w-5 text-gray-600 hover:text-gray-800" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded hover:bg-gray-100"
        >
          {isDarkMode ? (/* sun icon */ <FiSun className="h-5 w-5 text-yellow-400" />) : (/* moon icon */ <FiMoon className="h-5 w-5 text-gray-600" />)}
        </button>

        {/* User avatar and dropdown */}
        <div className="relative">
          <img
            src="https://via.placeholder.com/32"
            alt="User avatar"
            className="h-8 w-8 rounded-full cursor-pointer"
          />
          {/* Dropdown menu would go here */}
        </div>
      </div>
    </header>
  );
};

export default Header;