import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  setRole: (role: UserRole) => void;
  verifyEmail: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  const login = useCallback(async (email: string, _password: string) => {
    setState(s => ({ ...s, isLoading: true }));
    await new Promise(r => setTimeout(r, 800));
    
    const mockUser: User = {
      id: 'current-user',
      name: email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      avatar: '/avatar-1.jpg',
      role: null,
      bio: '',
      skills: [],
      location: '',
      website: '',
      verified: false,
      followers: 0,
      following: 0,
    };
    
    setState({ user: mockUser, isAuthenticated: true, isLoading: false });
    return true;
  }, []);

  const register = useCallback(async (email: string, _password: string, name: string) => {
    setState(s => ({ ...s, isLoading: true }));
    await new Promise(r => setTimeout(r, 800));
    
    const mockUser: User = {
      id: 'current-user',
      name,
      email,
      avatar: '/avatar-1.jpg',
      role: null,
      bio: '',
      skills: [],
      location: '',
      website: '',
      verified: false,
      followers: 0,
      following: 0,
    };
    
    setState({ user: mockUser, isAuthenticated: true, isLoading: false });
    return true;
  }, []);

  const logout = useCallback(() => {
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setState(s => s.user ? { ...s, user: { ...s.user, ...updates } } : s);
  }, []);

  const setRole = useCallback((role: UserRole) => {
    setState(s => s.user ? { ...s, user: { ...s.user, role } } : s);
  }, []);

  const verifyEmail = useCallback(() => {
    setState(s => s.user ? { ...s, user: { ...s.user, verified: true } } : s);
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateUser, setRole, verifyEmail }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
