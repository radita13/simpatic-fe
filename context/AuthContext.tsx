'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { AuthUser, UserRole } from '@/types/auth';
import { getMe, logout as authLogout } from '@/services/auth';
import { useIdleTimeout } from '@/hooks/auth/useIdleTimeout';
import { toast } from 'sonner';
import { useRouter, usePathname } from 'next/navigation';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const checkAuth = async () => {
    try {
      const response = await getMe();
      if (response.success && response.data?.user) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = (userData: AuthUser) => {
    setUser(userData);
  };

  const logout = async (isAutoLogout = false) => {
    await authLogout();
    setUser(null);
    if (!isAutoLogout) {
      router.push('/');
    }
  };

  const handleIdle = useCallback(async () => {
    // Only logout if the user is authenticated and not on the login page
    if (user && pathname !== '/') {
      await logout(true);
      toast.info('Sesi Anda telah berakhir karena tidak ada aktivitas selama 1 jam.', {
        duration: 5000,
      });
      router.push('/');
    }
  }, [user, pathname]); // Intentionally not including router to prevent re-creation loops

  // 1 Hour in milliseconds
  const IDLE_TIME = 60 * 60 * 1000;

  useIdleTimeout({
    onIdle: handleIdle,
    idleTime: IDLE_TIME,
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        checkAuth,
      }}
    >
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

export function hasRole(user: AuthUser | null, roles: UserRole[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}
