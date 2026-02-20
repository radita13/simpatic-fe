import { Metadata } from 'next';
import AdminLoginForm from '@/components/auth/AdminLoginForm';

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
