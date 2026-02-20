'use client';

import { useState } from 'react';
import { LoginCredentials, AuthResponse, UserRole } from '@/types/auth';
import { login as authLogin } from '@/services/auth';

interface UseLoginOptions {
  onSuccess?: (response: AuthResponse) => void;
  onError?: (error: string) => void;
}

export function useLogin(options?: UseLoginOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<AuthResponse | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await authLogin(credentials);
      setResponse(result);

      if (result.success) {
        options?.onSuccess?.(result);
      } else {
        setError(result.message);
        options?.onError?.(result.message);
      }

      return result;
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
    setResponse(null);
  };

  return {
    login,
    isLoading,
    error,
    response,
    reset,
  };
}

export function getRoleById(id: UserRole): { label: string; inputLabel: string; inputPlaceholder: string } {
  const roles: Record<UserRole, { label: string; inputLabel: string; inputPlaceholder: string }> = {
    student: {
      label: 'Mahasiswa',
      inputLabel: 'NIM',
      inputPlaceholder: 'Masukkan NIM',
    },
    lecturer: {
      label: 'Dosen',
      inputLabel: 'NIK',
      inputPlaceholder: 'Masukkan NIK',
    },
    admin: {
      label: 'Admin',
      inputLabel: 'Username',
      inputPlaceholder: 'Masukkan Username',
    },
  };
  return roles[id];
}
