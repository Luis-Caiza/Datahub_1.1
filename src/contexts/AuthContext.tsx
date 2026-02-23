import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'ciudadano';

interface User {
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('analytics_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, _password: string) => {
    // Simulated login - any credentials work
    const isAdmin = email.toLowerCase().includes('admin');
    const simulatedUser: User = {
      email,
      name: email.split('@')[0].replace(/[._]/g, ' '),
      role: isAdmin ? 'admin' : 'ciudadano',
      avatar: email.substring(0, 2).toUpperCase(),
    };
    
    localStorage.setItem('analytics_user', JSON.stringify(simulatedUser));
    setUser(simulatedUser);
  };

  const register = async (email: string, _password: string, name: string) => {
    const isAdmin = email.toLowerCase().includes('admin');
    const simulatedUser: User = {
      email,
      name,
      role: isAdmin ? 'admin' : 'ciudadano',
      avatar: name.substring(0, 2).toUpperCase(),
    };
    
    localStorage.setItem('analytics_user', JSON.stringify(simulatedUser));
    setUser(simulatedUser);
  };

  const logout = () => {
    localStorage.removeItem('analytics_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
