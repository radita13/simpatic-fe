import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { forgotPasswordSchema, ForgotPasswordFormData } from '@/validators/auth';

interface UseForgotPasswordOptions {
  role: 'lecturer' | 'student' | 'admin';
}

export function useForgotPassword({ role }: UseForgotPasswordOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual API logic
      console.log('Reset password request for:', data.email);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      toast.success(
        role === 'admin'
          ? 'Jika email terdaftar, instruksi reset password admin akan dikirimkan.'
          : 'Jika email terdaftar, instruksi reset password akan dikirimkan.'
      );

      const redirectPath =
        role === 'admin'
          ? `/auth/admin/forgot-password/otp?email=${encodeURIComponent(data.email)}`
          : `/auth/forgot-password/otp?email=${encodeURIComponent(data.email)}&role=${role}`;

      router.push(redirectPath);
    } catch (error) {
      toast.error('Gagal mengirim permintaan reset password. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    ...form,
    isLoading,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
