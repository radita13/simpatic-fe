'use client';

import { useState } from 'react';
import { LoginCredentials, UserRole } from '@/types/auth';
import { login as authLogin, logout as authLogout } from '@/services/auth';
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

      if (result.success && result.data?.user) {
        const role = result.data.user.role;
        if (expectedRole && role !== expectedRole) {
          await authLogout();
          const message = 'Kredensial tidak valid.';
          setError(message);
          options?.onError?.(message);
          return { success: false, message };
        }

        setAuthUser(result.data.user);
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
