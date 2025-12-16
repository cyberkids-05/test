import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem('bapresensi_user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = (userData) => {
    // Mock login - store user data
    const user = {
      id: Date.now(),
      email: userData.email,
      name: userData.name || 'Ahmad Ramadhan',
      school: userData.school || 'SMA Negeri 1 Jakarta',
      avatar: userData.email.charAt(0).toUpperCase(),
    };
    localStorage.setItem('bapresensi_user', JSON.stringify(user));
    setUser(user);
    setIsAuthenticated(true);
    return { success: true };
  };

  const register = (userData) => {
    // Mock registration - store user data
    const user = {
      id: Date.now(),
      email: userData.email,
      name: userData.name,
      school: userData.school,
      avatar: userData.name.charAt(0).toUpperCase(),
    };
    localStorage.setItem('bapresensi_user', JSON.stringify(user));
    setUser(user);
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('bapresensi_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
