'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useResetPassword } from '@/hooks/auth/useResetPassword';

export interface ResetPasswordFormProps {
  email: string;
  role: 'lecturer' | 'student' | 'admin';
}

export default function ResetPasswordForm({ email, role }: ResetPasswordFormProps) {
  const {
    register,
    formState: { errors },
    isLoading,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    returnPath,
    onSubmit,
  } = useResetPassword({ email, role });

  return (
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 px-4 py-8 sm:px-6 lg:px-8'>
      <div className='w-full max-w-md'>
        <div className='mb-8 flex flex-col items-center text-center'>
          <div className='flex h-16 w-16 items-center justify-center rounded-xl'>
            <Image
              src='/images/logo.png'
              alt='SIMPATIC Logo'
              width={100}
              height={100}
              className='object-contain'
            />
          </div>
          <h1 className='text-heading-text text-2xl font-bold tracking-tight'>SIMPATIC</h1>
          <p className='text-body-text mt-1 text-[10px] font-bold tracking-[0.2em] uppercase'>
            ACADEMIC HEALTH SYSTEM
          </p>
        </div>

        <Card className='border-t-brand-primary overflow-hidden rounded-t-xl rounded-b-xl border-x-0 border-t-4 border-b-0 bg-white py-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:px-8'>
          <CardHeader className='mb-4 space-y-2 px-6 sm:px-0'>
            <CardTitle className='text-heading-text text-2xl font-bold'>Ubah Password</CardTitle>
            <CardDescription className='text-body-text text-sm leading-relaxed'>
              Perbarui password keamanan Anda untuk menjaga agar akun tetap terlindungi.
            </CardDescription>
          </CardHeader>

          <CardContent className='px-6 sm:px-0'>
            <form onSubmit={onSubmit} className='space-y-6'>
              <div className='space-y-2'>
                <Label htmlFor='password' className='text-heading-text text-sm font-bold'>
                  New Password
                </Label>
                <div className='relative'>
                  <Input
                    id='password'
                    type={showPassword ? 'text' : 'password'}
                    placeholder='••••••••'
                    className={cn(
                      'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] bg-[#f8fafc] pr-12 pl-4',
                      errors.password && 'border-destructive focus:border-destructive',
                    )}
                    {...register('password')}
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='text-placeholder-text hover:text-heading-text absolute inset-y-0 right-0 flex items-center pr-4 transition-colors'
                  >
                    {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                  </button>
                </div>
                {errors.password && (
                  <p className='text-destructive text-sm'>{errors.password.message}</p>
                )}
              </div>

              <div className='space-y-2'>
                <Label htmlFor='confirmPassword' className='text-heading-text text-sm font-bold'>
                  Confirm New Password
                </Label>
                <div className='relative'>
                  <Input
                    id='confirmPassword'
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder='••••••••'
                    className={cn(
                      'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] bg-[#f8fafc] pr-12 pl-4',
                      errors.confirmPassword && 'border-destructive focus:border-destructive',
                    )}
                    {...register('confirmPassword')}
                  />
                  <button
                    type='button'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className='text-placeholder-text hover:text-heading-text absolute inset-y-0 right-0 flex items-center pr-4 transition-colors'
                  >
                    {showConfirmPassword ? (
                      <EyeOff className='h-5 w-5' />
                    ) : (
                      <Eye className='h-5 w-5' />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className='text-destructive text-sm'>{errors.confirmPassword.message}</p>
                )}
              </div>

              <div className='space-y-6 pt-2'>
                <Button
                  type='submit'
                  disabled={isLoading}
                  className='bg-brand-primary hover:bg-brand-primary/90 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg text-base font-semibold text-white transition-all duration-200 disabled:opacity-50'
                >
                  {isLoading ? 'Memperbarui...' : 'Update Password'}
                </Button>

                <div className='flex justify-center'>
                  <Link
                    href={returnPath}
                    className='text-brand-primary hover:text-brand-primary/80 flex items-center gap-2 text-sm font-bold transition-colors'
                  >
                    <ArrowLeft className='h-4 w-4' />
                    Kembali
                  </Link>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className='mt-7 text-center'>
        <p className='text-placeholder-text text-xs font-medium'>
          © 2026 SIMPATIC. All rights reserved.
        </p>
      </div>
    </div>
  );
}
