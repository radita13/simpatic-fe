'use client';

import { useState } from 'react';
import { LoginCredentials, UserRole, AuthUser } from '@/types/auth';
import { login as authLogin, logout as authLogout } from '@/services/auth/auth.service';
import { setAuthCookie } from '@/app/actions/authCookies';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface UseLoginOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function useLogin(options?: UseLoginOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login: setAuthUser } = useAuth();
  const router = useRouter();

  const login = async (credentials: LoginCredentials, expectedRole?: UserRole) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await authLogin(credentials);

      if (result.success && result.data) {
        const role = String(result.data.role).toLowerCase() as UserRole;
        if (expectedRole && role !== expectedRole) {
          await authLogout();
          const message = 'Kredensial tidak valid.';
          setError(message);
          options?.onError?.(message);
          return { success: false, message };
        }

        if (result.data.accessToken) {
          await setAuthCookie(result.data.accessToken);
        }

        const loggedInUser: AuthUser = {
          id: result.data['user-id']?.toString() || '',
          email: result.data.email || '',
          role: role,
          profile: {
            id: result.data['user-id']?.toString() || '',
            name: result.data.name || '',
          },
        };

        setAuthUser(loggedInUser);
        options?.onSuccess?.();

        if (role === 'admin') {
          router.replace('/dashboard/admin');
        } else if (role === 'lecturer') {
          router.replace('/dashboard/dosen');
        } else {
          router.replace('/dashboard/mahasiswa');
        }

        return result;
      } else {
        setError(result.message);
        options?.onError?.(result.message);
        return result;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      options?.onError?.(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setError(null);
  };

  return {
    login,
    isLoading,
    error,
    reset,
  };
}
