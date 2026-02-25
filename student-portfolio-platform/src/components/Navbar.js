import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold">
            Student Portfolio Platform
          </Link>
          
          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <Link to="/" className="hover:text-blue-200">Home</Link>
                <Link to="/login" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-50">
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link to={role === 'student' ? '/student/dashboard' : '/admin/dashboard'} className="hover:text-blue-200">
                  Dashboard
                </Link>
                <span className="text-blue-200">Welcome, {user.name}</span>
                <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
