import { Metadata } from 'next';
import AdminForgotPasswordForm from '@/components/auth/AdminForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Admin Lupa Password | SIMPATIC',
  description: 'Reset password untuk administrator sistem akademik Simpatic.',
};

export default function AdminForgotPasswordPage() {
  return <AdminForgotPasswordForm />;
}
