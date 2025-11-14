import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';
import { DUMMY_USER } from '../constants';
import { storageService } from '../services/storageService';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (credentials: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Check if user is logged in from a previous session
    const storedUser = localStorage.getItem('biznexus_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      storageService.setUser(parsedUser); // Initialize storage service with the user
    }
  }, []);

  const login = (credentials: any) => {
    // In a real app, you'd verify credentials against a backend
    console.log('Logging in with:', credentials);
    // Create a unique ID based on email for this demo
    const userId = `user_${credentials.email.replace(/[@.]/g, '_')}`;
    const loggedInUser: User = { ...DUMMY_USER, id: userId, name: credentials.name || DUMMY_USER.name, email: credentials.email };

    setUser(loggedInUser);
    storageService.setUser(loggedInUser); // Set user for storage service
    localStorage.setItem('biznexus_user', JSON.stringify(loggedInUser));
  };

  const logout = () => {
    setUser(null);
    storageService.setUser(null); // Clear user from storage service
    localStorage.removeItem('biznexus_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, logout }}>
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