import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  FileText,
  LogOut,
  BarChart3,
  Plus,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const isTeacher = user.role === 'teacher';
  const basePath = isTeacher ? '/teacher' : '/student';

  const menuItems = isTeacher ? [
    { icon: Home, label: 'Dashboard', path: '/teacher/dashboard' },
    { icon: Users, label: 'Students', path: '/teacher/students' },
    { icon: Plus, label: 'Add Student', path: '/teacher/add-student' },
    { icon: BarChart3, label: 'Reports', path: '/teacher/reports' },
  ] : [
    { icon: Home, label: 'Dashboard', path: '/student/dashboard' },
    { icon: FileText, label: 'My Report', path: '/student/report' },
  ];

  return (
    <aside className="w-72 bg-slate-900/40 backdrop-blur-2xl border-r border-white/10 text-white min-h-screen shadow-[0_0_40px_rgba(0,0,0,0.1)] relative z-20 flex flex-col">
      <div className="p-8 pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent drop-shadow-sm">
          {isTeacher ? 'Teacher' : 'Student'}
        </h1>
        <p className="text-sm text-blue-200 mt-2 font-medium opacity-80">{user.name}</p>
      </div>

      <nav className="flex-1 space-y-3 px-4 mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-4 px-5 py-3.5 rounded-xl transition-all duration-300 font-semibold tracking-wide ${
                isActive
                  ? 'bg-blue-600/80 shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-400/30 text-white scale-[1.02]'
                  : 'hover:bg-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <Icon size={22} className={isActive ? 'text-white' : 'text-blue-300 opacity-70'} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 mt-auto">
        <button
          onClick={logout}
          className="flex items-center space-x-4 px-5 py-3.5 rounded-xl w-full text-left font-semibold text-gray-300 hover:text-white hover:bg-red-500/80 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:border hover:border-red-400/30 transition-all duration-300"
        >
          <LogOut size={22} className="opacity-70 group-hover:opacity-100" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

