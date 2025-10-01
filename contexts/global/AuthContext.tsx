import React, { createContext, useContext, useEffect, useState } from 'react';

interface ExtendedUser {
  uid: string;
  email: string | null;
  firstName?: string;
  lastName?: string;
  category?: string;
  bio?: string;
  role?: 'creator' | 'business';
  profileImage?: string;
  coverImage?: string;
  businessName?: string;
  // Add more field when needed
}

interface AuthContextType {
  user: ExtendedUser | null;
  setUser: React.Dispatch<React.SetStateAction<ExtendedUser | null>>;
  isAuthenticated: boolean;
  login: (userData: ExtendedUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<ExtendedUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (userData: ExtendedUser) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  useEffect(() => {
    // Check for existing authentication state
    // For now, we'll start with no user (unauthenticated state)
    // In a real app, you would check AsyncStorage or your auth service here
    console.log('AuthContext initialized - user not authenticated');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};