'use client';

import Image from 'next/image';

interface AuthLayoutProps {
  children?: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='bg-brand-primary relative hidden flex-col justify-between overflow-hidden p-10 lg:flex lg:w-1/2'>
      <div className='absolute inset-0 z-0'>
        <Image
          src='/images/login.jpg'
          alt='Medical background'
          fill
          className='object-cover opacity-80'
          priority
        />
        <div className='bg-brand-primary/90 absolute inset-0' />
      </div>

      <div className='relative z-10 flex items-center gap-3'>
        <div className='flex h-10 w-10 items-center justify-center rounded-lg'>
          <Image src='/images/logo.png' alt='Stikes Notokusumo Yogyakarta' width={60} height={60} />
        </div>
        <span className='text-2xl font-bold tracking-wide text-white'>SIMPATIC</span>
      </div>

      {children || (
        <div className='relative z-10 max-w-lg'>
          <h1 className='mb-6 text-5xl leading-tight font-bold text-white'>
            Integrated Clinical
            <br />
            Academic System
          </h1>
          <p className='text-lg leading-relaxed text-white/90'>
            Empowering the next generation of medical professionals with streamlined academic
            management and clinical tracking.
          </p>
        </div>
      )}

      <div className='relative z-10'>
        <p className='text-sm text-white/70'>© 2026 Simpatic. All rights reserved.</p>
      </div>
    </div>
  );
}
