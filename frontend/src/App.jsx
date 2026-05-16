import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthContext from './contexts/AuthContext';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import TasksPage from './pages/TasksPage';
import TeamPage from './pages/TeamPage';
import ProfilePage from './pages/ProfilePage';
import AnalyticsPage from './pages/AnalyticsPage';
import { toast } from 'react-hot-toast';

// Import and initialize react-hot-toast
import 'react-hot-toast/dist/styles.css';

function App() {
  return (
    <AuthContext>
      <BrowserRouter>
        <div className="min-h-screen">
          {/* Toast container */}
          <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 50 }} />

          <Routes>
            {/* Auth routes */}
            <Route
              element={
                <AuthLayout>
                  <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/" element={<Navigate replace to="/login" />} />
                  </Routes>
                </AuthLayout>
              }
            />

            {/* Protected routes */}
            <Route
              element={
                <MainLayout>
                  <Routes>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:id" element={<ProjectDetailPage />} />
                    <Route path="/tasks" element={<TasksPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                    <Route path="*" element={<Navigate replace to="/dashboard" />} />
                  </Routes>
                </MainLayout>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthContext>
  );
}

export default App;