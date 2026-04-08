import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';
import type { UserRole } from '../types/module.js';

const STORAGE_KEY = 'lp-demo-role';

interface AuthContextValue {
  role: UserRole;
  isAuthenticated: boolean;
  signInAs: (role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readInitialRole(): UserRole {
  if (typeof window !== 'undefined') {
    const storedRole = window.localStorage.getItem(STORAGE_KEY);

    if (storedRole === 'guest' || storedRole === 'user' || storedRole === 'admin') {
      return storedRole;
    }
  }

  const previewRole = (import.meta as ImportMeta & {
    env?: Record<string, string | undefined>;
  }).env?.VITE_PREVIEW_ROLE;

  if (previewRole === 'admin') {
    return 'admin';
  }

  if (previewRole === 'user') {
    return 'user';
  }

  return 'guest';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(() => readInitialRole());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, role);
    }
  }, [role]);

  const signInAs = useCallback((nextRole: UserRole) => {
    setRole(nextRole);
  }, []);

  const signOut = useCallback(() => {
    setRole('guest');
  }, []);

  const value = useMemo(
    () => ({
      role,
      isAuthenticated: role !== 'guest',
      signInAs,
      signOut
    }),
    [role, signInAs, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside the AuthProvider.');
  }

  return context;
}
