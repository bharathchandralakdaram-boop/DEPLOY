import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEMO_USERS = {
  student: {
    name: 'Alex Mercer',
    email: 'student@campusfix.com',
    role: 'student',
    studentId: 'STU-2024-8841',
    department: 'Computer Science & Engineering',
    year: '3rd Year (Batch 2026)',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  },
  admin: {
    name: 'Prof. Robert Vance',
    email: 'admin@campusfix.com',
    role: 'admin',
    adminId: 'ADM-1001',
    department: 'Campus Infrastructure & Operations',
    title: 'Senior Systems Administrator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('campusfix_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* default fallback */ }
    }
    return DEMO_USERS.student; // Default demo student logged in
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('campusfix_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('campusfix_user');
    }
  }, [user]);

  const login = (email, password, role = 'student') => {
    let userData;
    if (role === 'admin' || email.includes('admin')) {
      userData = DEMO_USERS.admin;
    } else {
      userData = {
        ...DEMO_USERS.student,
        email: email || DEMO_USERS.student.email
      };
    }
    setUser(userData);
    return userData;
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role) => {
    if (role === 'admin') {
      setUser(DEMO_USERS.admin);
    } else {
      setUser(DEMO_USERS.student);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole, DEMO_USERS }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
