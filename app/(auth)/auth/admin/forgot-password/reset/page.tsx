import { Metadata } from 'next';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Admin Ubah Password | SIMPATIC',
  description: 'Ubah password administrator Anda.',
};

export default async function AdminResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const email = resolvedSearchParams?.email || 'admin@contoh.com';

  return (
    <Suspense
      fallback={<div className='flex h-screen w-full items-center justify-center'>Loading...</div>}
    >
      <ResetPasswordForm email={email} role='admin' />
    </Suspense>
  );
}
