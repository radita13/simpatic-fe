'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, hasRole } from '@/context/AuthContext';
import { UserRole } from '@/types/auth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  fallbackPath?: string;
}

export function ProtectedRoute({
  children,
  allowedRoles,
  fallbackPath = '/auth/login',
}: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(fallbackPath);
        return;
      }

      if (allowedRoles && user && !hasRole(user, allowedRoles)) {
        const rolePath =
          user.role === 'admin' ? '/admin' : user.role === 'lecturer' ? '/dosen' : '/mahasiswa';
        router.push(rolePath);
      }
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, fallbackPath, router]);

  if (isLoading) {
    return (
      <div className='flex h-screen w-full items-center justify-center'>
        <Loader2 className='text-brand-primary h-8 w-8 animate-spin' />
      </div>
    );
  }

  if (!isAuthenticated || (allowedRoles && user && !hasRole(user, allowedRoles))) {
    return null;
  }

  return <>{children}</>;
}
