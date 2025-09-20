import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  email: string;
  name: string;
  avatar: string;
  subscription: string;
  provider?: string;
}

interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, confirmPassword: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  loginWithApple: () => Promise<{ success: boolean; error?: string }>;
  continueAsGuest: () => void;
  logout: () => void;
  resetPassword: (email: string) => Promise<{ success: boolean; message?: string }>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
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

  const login = async (email: string, password: string) => {
    try {
      // Simulate API call
      const userData: User = {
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
      return { success: false, error: (error as Error).message };
    }
  };

  const signup = async (email: string, password: string, confirmPassword: string) => {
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
      const userData: User = {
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
      return { success: false, error: (error as Error).message };
    }
  };

  const loginWithApple = async () => {
    try {
      const userData: User = {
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
      return { success: false, error: (error as Error).message };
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

  const resetPassword = async (email: string) => {
    // Simulate password reset
    return { success: true, message: 'Password reset email sent' };
  };

  const value: AuthContextType = {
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