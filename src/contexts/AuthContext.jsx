import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('floowsou_user');
    const guestMode = localStorage.getItem('floowsou_guest');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else if (guestMode) {
      setIsGuest(true);
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call
      const userData = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        avatar: `https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=100`,
        subscription: 'free'
      };
      
      setUser(userData);
      setIsGuest(false);
      localStorage.setItem('floowsou_user', JSON.stringify(userData));
      localStorage.removeItem('floowsou_guest');
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const signup = async (email, password, confirmPassword) => {
    if (password !== confirmPassword) {
      return { success: false, error: 'Passwords do not match' };
    }
    
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }
    
    return login(email, password);
  };

  const loginWithGoogle = async () => {
    try {
      const userData = {
        id: Date.now(),
        email: 'user@gmail.com',
        name: 'Google User',
        avatar: `https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=100`,
        subscription: 'free',
        provider: 'google'
      };
      
      setUser(userData);
      setIsGuest(false);
      localStorage.setItem('floowsou_user', JSON.stringify(userData));
      localStorage.removeItem('floowsou_guest');
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const loginWithApple = async () => {
    try {
      const userData = {
        id: Date.now(),
        email: 'user@icloud.com',
        name: 'Apple User',
        avatar: `https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=100`,
        subscription: 'free',
        provider: 'apple'
      };
      
      setUser(userData);
      setIsGuest(false);
      localStorage.setItem('floowsou_user', JSON.stringify(userData));
      localStorage.removeItem('floowsou_guest');
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem('floowsou_guest', 'true');
    localStorage.removeItem('floowsou_user');
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('floowsou_user');
    localStorage.removeItem('floowsou_guest');
  };

  const resetPassword = async (email) => {
    // Simulate password reset
    return { success: true, message: 'Password reset email sent' };
  };

  const value = {
    user,
    isGuest,
    loading,
    login,
    signup,
    loginWithGoogle,
    loginWithApple,
    continueAsGuest,
    logout,
    resetPassword,
    isAuthenticated: !!user || isGuest
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};