import { Metadata } from 'next';
import OtpVerificationForm from '@/components/auth/OtpVerificationForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Verifikasi OTP | SIMPATIC',
  description: 'Verifikasi kode OTP Anda.',
};

export default async function OtpVerificationPage({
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
      <OtpVerificationForm email={email} role={role} />
    </Suspense>
  );
}
