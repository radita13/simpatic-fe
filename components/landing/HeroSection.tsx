'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className='relative flex min-h-[600px] items-center overflow-hidden lg:min-h-[700px]'>
      {/* Background Image & Overlay */}
      <div className='absolute inset-0 z-0'>
        <Image
          src='/images/Herosection.png'
          alt='Medical students in clinical setting'
          fill
          className='object-cover object-center'
          priority
        />
        <div className='absolute inset-0 z-10 bg-linear-to-r from-[#0d131b]/90 via-[#0d131b]/70 to-[#0d131b]/20' />
      </div>

      <div className='relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8'>
        <div className='max-w-2xl'>
          {/* Badge */}
          <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-100 backdrop-blur-sm'>
            <span className='size-2 animate-pulse rounded-full bg-blue-400'></span>
            Academic Year 2023/2024
          </div>

          {/* Heading */}
          <h1 className='mb-6 text-4xl leading-tight font-bold text-white md:text-5xl lg:text-6xl'>
            Digitalizing <br />
            <span className='bg-linear-to-r from-blue-200 to-white bg-clip-text text-transparent'>
              Medical Excellence
            </span>
          </h1>

          {/* Description */}
          <p className='mb-10 max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl'>
            The integrated academic management system designed specifically for the clinical phase.
            Empowering students, lecturers, and administrators with real-time tracking and
            assessment.
          </p>

          {/* CTA Buttons */}
          <div className='flex flex-col gap-3 sm:flex-row sm:gap-5'>
            <Link href='#portals' className='w-full sm:w-auto'>
              <Button className='bg-brand-primary shaodw-brand-primary/30 hover:bg-brand-primary/90 h-auto w-full gap-2 rounded-xl px-4 py-2.5 text-base font-semibold shadow-lg transition-all sm:min-w-[250px] sm:px-8 sm:py-3 sm:text-lg'>
                Access Dashboard
                <ArrowRight className='size-4 sm:size-5' />
              </Button>
            </Link>

            <Link href='#features' className='w-full sm:w-auto'>
              <Button className='h-auto w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 sm:px-8 sm:py-3 sm:text-lg'>
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
