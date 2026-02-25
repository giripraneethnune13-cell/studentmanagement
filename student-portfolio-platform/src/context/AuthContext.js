import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const login = (username, password) => {
    // Mock login logic
    if (username === 'student' && password === 'student123') {
      setUser({ id: 1, name: 'Praneeth', username: 'student' });
      setRole('student');
      return { success: true, role: 'student' };
    } else if (username === 'admin' && password === 'admin123') {
      setUser({ id: 2, name: 'Admin User', username: 'admin' });
      setRole('admin');
      return { success: true, role: 'admin' };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
