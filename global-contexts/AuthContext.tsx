import React, { createContext, useContext, useEffect, useState } from 'react';

interface ExtendedUser {
  uid: string;
  email: string | null;
  firstName?: string;
  lastName?: string;
  category?: string;
  bio?: string;
  role?: string;
  // Add more field when needed
}

interface AuthContextType {
  user: ExtendedUser | null;
  setUser: React.Dispatch<React.SetStateAction<ExtendedUser | null>>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<ExtendedUser | null>(null);

  useEffect(() => {
    // Placeholder effect: simulate a logged-in user or null until MongoDB is implemented
    const simulatedUser: ExtendedUser | null = {
      uid: 'dummy-uid',
      email: 'dummy@example.com',
      firstName: 'Dummy',
      lastName: 'User',
      category: 'test',
      bio: 'This is a dummy user.',
      role: 'user',
    };
    setUser(simulatedUser);

    // Cleanup function if needed
    return () => {
      setUser(null);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};