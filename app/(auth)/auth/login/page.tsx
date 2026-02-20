import { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Masuk ke dalam sistem akademik Simpatic.',
};

export default function LoginPage() {
  return <LoginForm />;
}
