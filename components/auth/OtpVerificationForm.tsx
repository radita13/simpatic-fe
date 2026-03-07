'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils/utils';
import { useOtpVerification } from '@/hooks/auth/useOtpVerification';

interface OtpVerificationFormProps {
  email: string;
  role: 'lecturer' | 'student' | 'admin';
}

export default function OtpVerificationForm({ email, role }: OtpVerificationFormProps) {
  const {
    otp,
    isLoading,
    timeLeft,
    maskedEmail,
    returnPath,
    handleResend,
    handleChange,
    handleKeyDown,
    onSubmit,
  } = useOtpVerification({ email, role });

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

        <Card className='border-t-brand-primary rounded-xl border-x-0 border-t-4 border-b-0 bg-white py-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:px-8'>
          <CardHeader className='mb-2 space-y-2 px-6 sm:px-0'>
            <CardTitle className='text-heading-text text-2xl font-bold'>OTP Kode</CardTitle>
            <CardDescription className='text-body-text text-sm leading-relaxed'>
              Kami telah mengirimkan kode verifikasi 6 digit ke alamat email terdaftar anda{' '}
              <span className='text-heading-text font-bold'>{maskedEmail}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className='flex flex-col items-center px-6 sm:px-0'>
            <form onSubmit={onSubmit} className='w-full space-y-8'>
              <div className='flex justify-center gap-2 sm:gap-3'>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type='text'
                    inputMode='numeric'
                    maxLength={6} // allow paste over
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onFocus={(e) => e.target.select()}
                    disabled={isLoading}
                    className='focus:border-brand-primary focus:ring-brand-primary/20 flex h-14 w-12 appearance-none items-center justify-center rounded-md border border-[#e2e8f0] bg-[#f8fafc] text-center text-xl font-semibold transition-all outline-none focus:ring-4 disabled:opacity-50'
                  />
                ))}
              </div>

              <div className='space-y-6 pt-1'>
                <Button
                  type='submit'
                  disabled={isLoading || otp.join('').length !== 6}
                  className='bg-brand-primary hover:bg-brand-primary/90 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg text-base font-semibold text-white transition-all duration-200 disabled:opacity-50'
                >
                  {isLoading ? 'Memverifikasi...' : 'Verifikasi'}
                </Button>

                <div className='text-center text-sm'>
                  <span className='text-body-text'>Tidak menerima kode? </span>
                  <button
                    type='button'
                    onClick={handleResend}
                    disabled={timeLeft > 0}
                    className={cn(
                      'font-semibold transition-colors',
                      timeLeft > 0 ? 'text-placeholder-text' : 'text-brand-primary hover:underline',
                    )}
                  >
                    Kirim ulang {timeLeft > 0 ? `0:${timeLeft.toString().padStart(2, '0')}` : ''}
                  </button>
                </div>

                <div className='flex justify-center border-t border-[#e2e8f0] pt-6'>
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

      <div className='mt-5 text-center'>
        <p className='text-placeholder-text text-xs font-medium'>
          © 2026 SIMPATIC. All rights reserved.
        </p>
      </div>
    </div>
  );
}
