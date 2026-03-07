import { Metadata } from 'next';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Lupa Password',
  description: 'Reset password untuk sistem akademik Simpatic.',
};

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <ForgotPasswordForm />
    </Suspense>
  );
}
