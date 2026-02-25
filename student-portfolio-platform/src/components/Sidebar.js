import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/student/create-project', label: 'Create Project', icon: '➕' },
    { path: '/student/portfolio', label: 'My Portfolio', icon: '💼' }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/projects', label: 'All Projects', icon: '📁' }
  ];

  const links = role === 'student' ? studentLinks : adminLinks;

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">{role === 'student' ? 'Student' : 'Admin'} Panel</h2>
        <div className="h-1 bg-blue-500 w-16"></div>
      </div>
      
      <nav className="space-y-2">
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center space-x-3 p-3 rounded transition ${
              location.pathname === link.path
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700'
            }`}
          >
            <span className="text-xl">{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
