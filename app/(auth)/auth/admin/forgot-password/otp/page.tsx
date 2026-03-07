import { Metadata } from 'next';
import OtpVerificationForm from '@/components/auth/OtpVerificationForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Admin Verifikasi OTP | SIMPATIC',
  description: 'Verifikasi kode OTP untuk administrator.',
};

export default async function AdminOtpVerificationPage({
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
      <OtpVerificationForm email={email} role='admin' />
    </Suspense>
  );
}
