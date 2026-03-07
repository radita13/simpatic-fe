import { Metadata } from 'next';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Ubah Password | SIMPATIC',
  description: 'Ubah password Anda.',
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; role?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const email = resolvedSearchParams?.email || 'email@contoh.com';
  const rawRole = resolvedSearchParams?.role;
  const role: 'lecturer' | 'student' = rawRole === 'lecturer' ? 'lecturer' : 'student';

  return (
    <Suspense
      fallback={<div className='flex h-screen w-full items-center justify-center'>Loading...</div>}
    >
      <ResetPasswordForm email={email} role={role} />
    </Suspense>
  );
}
