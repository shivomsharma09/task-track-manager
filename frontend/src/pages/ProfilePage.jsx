import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { FiUser, FiMail, FiCheckCircle, FiX, FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await updateUser(formData);
      if (result.success) {
        // Update the user in context
        setShowEditModal(false);
        toast.success('Profile updated successfully');
      } else {
        toast.error(result.error || 'Update failed');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <button
          onClick={() => {
            setFormData({
              name: user.name || '',
              email: user.email || ''
            });
            setShowEditModal(true);
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
        >
          <FiEdit2 className="h-4 w-4" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Edit Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-4 py-2 bg-blue-600 text-white font-medium rounded-md disabled:opacity-50
                           transition-colors hover:bg-blue-700 ${loading ? 'cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Saving...' : 'Update Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Profile Info */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex items-center space-x-6">
          <div className="h-16 w-16 rounded-full flex items-center justify-center bg-blue-100">
            <FiUser className="h-8 w-8 text-blue-600" />
          </div>
          <div className="flex-1 space-y-3">
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-lg text-gray-600">{user.email}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>
                <FiUsers className="h-4 w-4 mr-1" />
                <span className="font-medium capitalize">{user.role}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Account Information</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
            <FiMail className="h-5 w-5 text-gray-600" />
            <div>
              <h3 className="font-medium text-gray-800">Email Settings</h3>
              <p className="text-sm text-gray-600">
                You'll receive email notifications for task updates, project assignments, and deadlines.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
            <FiCheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <h3 className="font-medium text-gray-800">Account Status</h3>
              <p className="text-sm text-gray-600">
                Your account is active and in good standing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;