'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils/utils';
import { useLogin } from '@/hooks/auth/useLogin';
import { loginSchema } from '@/validators/login';
import AuthLayout from '@/components/layouts/auth/AuthLayout';
import Link from 'next/link';

export default function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const { login, isLoading, error } = useLogin({
    onSuccess: () => {
      console.log('Admin login successful');
    },
    onError: (errorMsg) => {
      console.error('Admin login failed:', errorMsg);
    },
  });

  const currentRole = { inputLabel: 'Email', inputPlaceholder: 'Masukkan email' };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});

    const validation = loginSchema.safeParse({ identifier: credential, password });

    if (!validation.success) {
      const errorMap: Record<string, string> = {};
      validation.error.issues.forEach((err) => {
        errorMap[err.path[0] as string] = err.message;
      });
      setValidationErrors(errorMap);
      return;
    }

    const credentials = {
      identifier: credential,
      password,
    };

    await login(credentials, 'admin');
  };

  return (
    <div className='flex h-screen w-full overflow-hidden'>
      <AuthLayout />

      <div className='flex flex-1 flex-col justify-center bg-white px-8 py-12 sm:px-12 lg:px-20 xl:px-32'>
        <div className='mx-auto w-full lg:mx-0'>
          <Card className='border-0 shadow-none'>
            <CardHeader className='px-0 pb-4'>
              <CardTitle className='text-heading-text mb-2 text-3xl font-bold'>
                Admin Portal
              </CardTitle>
              <CardDescription className='text-body-text text-base'>
                Khusus untuk administrator sistem
              </CardDescription>
            </CardHeader>

            <CardContent className='px-0'>
              <form onSubmit={handleLogin} className='space-y-6'>
                <div className='space-y-2'>
                  <Label htmlFor='credential' className='text-heading-text text-sm font-semibold'>
                    {currentRole.inputLabel}
                  </Label>
                  <Input
                    id='credential'
                    type='text'
                    value={credential}
                    onChange={(e) => setCredential(e.target.value)}
                    placeholder={currentRole.inputPlaceholder}
                    className={cn(
                      'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] pr-12',
                      validationErrors.credential && 'border-destructive focus:border-destructive',
                    )}
                  />
                  {validationErrors.credential && (
                    <p className='text-destructive text-sm'>{validationErrors.credential}</p>
                  )}
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='password' className='text-heading-text text-sm font-semibold'>
                    Password
                  </Label>
                  <div className='relative'>
                    <Input
                      id='password'
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder='Masukkan password'
                      className={cn(
                        'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] pr-12',
                        validationErrors.password && 'border-destructive focus:border-destructive',
                      )}
                    />
                    <button
                      type='button'
                      onClick={() => setShowPassword(!showPassword)}
                      className='text-placeholder-text hover:text-body-text absolute top-1/2 right-4 -translate-y-1/2 transition-colors'
                    >
                      {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                    </button>
                  </div>
                  {validationErrors.password && (
                    <p className='text-destructive text-sm'>{validationErrors.password}</p>
                  )}
                </div>

                <div className='flex justify-end'>
                  <Link
                    href='/auth/admin/forgot-password'
                    className='text-brand-primary hover:text-body-text text-sm font-semibold transition-colors'
                  >
                    Lupa Password?
                  </Link>
                </div>

                {error && <p className='text-destructive text-sm'>{error}</p>}

                <Button
                  type='submit'
                  disabled={isLoading}
                  className='bg-brand-primary shadow-brand-primary/25 hover:bg-brand-primary/80 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold text-white shadow-lg transition-all duration-200 disabled:opacity-50'
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
