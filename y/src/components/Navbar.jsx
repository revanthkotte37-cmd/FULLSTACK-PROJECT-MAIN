import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Bell, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="px-6 pt-4 pb-2 sticky top-0 z-50">
      <nav className="glass-panel rounded-2xl px-8 py-4 flex justify-between items-center transition-all duration-300">
        <div className="flex-1">
          <h2 className="text-gray-800 font-bold tracking-tight text-xl">
            {user?.role === 'teacher'
              ? 'Performance Analytics System'
              : 'My Academic Dashboard'}
          </h2>
        </div>
        
        <div className="flex items-center space-x-6">
          <button className="relative text-gray-600 hover:text-indigo-600 transition-colors">
            <Bell size={24} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
          </button>
          
          <div className="flex items-center space-x-4 border-l border-gray-300 pl-6">
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-2 rounded-full border border-indigo-200">
              <User size={20} className="text-indigo-700" />
            </div>
            <div className="text-sm">
              <p className="font-bold text-gray-900">{user?.name}</p>
              <p className="text-indigo-600 font-medium capitalize">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-500 ml-4 p-2 rounded-xl hover:bg-red-50 transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

