import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface UseOtpVerificationOptions {
  email: string;
  role: 'lecturer' | 'student' | 'admin';
}

export function useOtpVerification({ email, role }: UseOtpVerificationOptions) {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(59);
  const router = useRouter();

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleResend = () => {
    if (timeLeft > 0) return;
    setTimeLeft(59);
    setOtp(['', '', '', '', '', '']);
    toast.success('Kode OTP baru telah dikirimkan ke email Anda.');
  };

  const handleChange = (index: number, value: string) => {
    const numbersOnly = value.replace(/\D/g, '');

    if (numbersOnly.length > 1) {
      const pastedData = numbersOnly.slice(0, 6 - index);
      const newOtp = [...otp];
      for (let i = 0; i < pastedData.length; i++) {
        if (index + i < 6) newOtp[index + i] = pastedData[i];
      }
      setOtp(newOtp);

      const isFull = newOtp.join('').length === 6;
      if (isFull) {
        (document.activeElement as HTMLElement)?.blur();
      } else {
        const nextIndex = Math.min(index + pastedData.length, 5);
        document.getElementById(`otp-${nextIndex}`)?.focus();
      }
      return;
    }

    const singleValue = numbersOnly.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = singleValue;
    setOtp(newOtp);

    const isFull = newOtp.join('').length === 6;
    if (isFull && singleValue) {
      (document.activeElement as HTMLElement)?.blur();
    } else if (singleValue && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      toast.error('Masukkan 6 digit kode OTP');
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Verifikasi berhasil! Mengalihkan ke halaman reset password...');

      const resetPath =
        role === 'admin'
          ? `/auth/admin/forgot-password/reset?email=${encodeURIComponent(email)}`
          : `/auth/forgot-password/reset?email=${encodeURIComponent(email)}&role=${role}`;

      router.push(resetPath);
    } catch (error) {
      toast.error('Kode OTP tidak valid atau telah kadaluarsa.');
    } finally {
      setIsLoading(false);
    }
  };

  const maskEmail = (emailStr: string) => {
    if (!emailStr || !emailStr.includes('@')) return emailStr;
    const [localPart, domain] = emailStr.split('@');
    if (localPart.length <= 4) {
      return `${localPart.charAt(0)}***@${domain}`;
    }
    const start = localPart.slice(0, 3);
    const end = localPart.slice(-2);
    return `${start}***${end}@${domain}`;
  };

  const returnPath =
    role === 'admin'
      ? '/auth/admin/login'
      : role === 'lecturer'
        ? '/auth/login?role=lecturer'
        : '/auth/login';

  return {
    otp,
    isLoading,
    timeLeft,
    maskedEmail: maskEmail(email),
    returnPath,
    handleResend,
    handleChange,
    handleKeyDown,
    onSubmit,
  };
}
