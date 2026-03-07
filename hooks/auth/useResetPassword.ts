import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { resetPasswordSchema, ResetPasswordFormData } from '@/validators/auth';

interface UseResetPasswordOptions {
  email: string;
  role: 'lecturer' | 'student' | 'admin';
}

export function useResetPassword({ email, role }: UseResetPasswordOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    try {
      console.log('Resetting password for:', email);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Password berhasil diperbarui! Silahkan login dengan password baru.');

      const returnPath =
        role === 'admin'
          ? '/auth/admin/login'
          : role === 'lecturer'
            ? '/auth/login?role=lecturer'
            : '/auth/login';

      router.push(returnPath);
    } catch (error) {
      toast.error('Gagal memperbarui password. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const returnPath =
    role === 'admin'
      ? '/auth/admin/login'
      : role === 'lecturer'
        ? '/auth/login?role=lecturer'
        : '/auth/login';

  return {
    ...form,
    isLoading,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    returnPath,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
