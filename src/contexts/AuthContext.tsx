import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  memberSince: string;
  phone?: string;
  dateOfBirth?: string;
  location?: string;
  bio?: string;
  preferences: {
    currency: string;
    language: string;
    notifications: boolean;
    emailUpdates?: boolean;
    smsUpdates?: boolean;
    marketingEmails?: boolean;
    theme?: string;
    timezone?: string;
  };
  stats?: {
    totalTrips: number;
    totalSpent: number;
    countriesVisited: number;
    averageRating: number;
    favoriteDestination: string;
    totalSavings: number;
    upcomingTrips: number;
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: SignupData) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  isLoading: boolean;
}

interface SignupData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const checkAuthStatus = () => {
      const savedUser = localStorage.getItem('user');
      const token = localStorage.getItem('authToken');
      
      if (savedUser && token) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        } catch (error) {
          console.error('Error parsing saved user data:', error);
          localStorage.removeItem('user');
          localStorage.removeItem('authToken');
        }
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user exists in localStorage (simulated database)
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const existingUser = users.find((u: any) => u.email === email && u.password === password);
      
      if (existingUser) {
        const userData: User = {
          id: existingUser.id,
          email: existingUser.email,
          firstName: existingUser.firstName,
          lastName: existingUser.lastName,
          avatar: existingUser.avatar,
          memberSince: existingUser.memberSince,
          preferences: existingUser.preferences || {
            currency: 'USD',
            language: 'English',
            notifications: true
          }
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const signup = async (userData: SignupData): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const existingUser = users.find((u: any) => u.email === userData.email);
      
      if (existingUser) {
        setIsLoading(false);
        return false; // User already exists
      }
      
      // Create new user
      const newUser = {
        id: 'user_' + Date.now(),
        email: userData.email,
        password: userData.password, // In real app, this would be hashed
        firstName: userData.firstName,
        lastName: userData.lastName,
        avatar: `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200`,
        memberSince: new Date().getFullYear().toString(),
        preferences: {
          currency: 'USD',
          language: 'English',
          notifications: true
        },
        stats: {
          totalTrips: Math.floor(Math.random() * 10) + 1,
          totalSpent: Math.floor(Math.random() * 5000) + 1000,
          countriesVisited: Math.floor(Math.random() * 15) + 1,
          averageRating: 4.0 + Math.random(),
          favoriteDestination: 'Tokyo, Japan',
          totalSavings: Math.floor(Math.random() * 1000) + 200,
          upcomingTrips: Math.floor(Math.random() * 3)
        },
        stats: {
          totalTrips: Math.floor(Math.random() * 10) + 1,
          totalSpent: Math.floor(Math.random() * 5000) + 1000,
          countriesVisited: Math.floor(Math.random() * 15) + 1,
          averageRating: 4.0 + Math.random(),
          favoriteDestination: 'Paris, France',
          totalSavings: Math.floor(Math.random() * 1000) + 200,
          upcomingTrips: Math.floor(Math.random() * 3)
        },
        trips: []
      };
      
      // Save to localStorage (simulated database)
      users.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      
      // Auto-login after signup
      const userForState: User = {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        avatar: newUser.avatar,
        memberSince: newUser.memberSince,
        preferences: newUser.preferences
      };
      
      setUser(userForState);
      localStorage.setItem('user', JSON.stringify(userForState));
      localStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in registered users as well
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...userData };
        localStorage.setItem('registeredUsers', JSON.stringify(users));
      }
    }
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    updateUser,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};