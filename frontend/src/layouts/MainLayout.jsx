import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200
                   transition-transform duration-300 ease-in-out
                   ${sidebarOpen ? 'transform-none' : '-translate-x-full'}
                   z-50`}
      >
        <Sidebar user={user} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} logout={logout} />
      </div>

      {/* Main content */}
      <div className={`flex-1 ml-64 transition-margin duration-300 ease-in-out
                     ${sidebarOpen ? 'ml-64' : 'ml-0'}
                     p-6 overflow-y-auto`}>
        <Header user={user} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} logout={logout} />
        <main className="mt-8">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;