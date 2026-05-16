import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-6 space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Team Task Manager
          </h2>
          <p className="text-center text-gray-600">
            Manage your team's projects and tasks efficiently
          </p>
        </div>
        <div className="space-y-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;