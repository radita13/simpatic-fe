'use client';

import Image from 'next/image';
import { TrendingUp, Activity, Calculator, MapPin } from 'lucide-react';

export default function BenefitsSection() {
  return (
    <section id='benefits' className='border-border/60 border-y bg-white py-20'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col items-center gap-16 lg:flex-row'>
          {/* Left Side: Image with floating element */}
          <div className='w-full lg:w-1/2'>
            <div className='relative'>
              <div className='absolute -top-10 -left-10 h-40 w-40 rounded-full bg-blue-100 opacity-50 blur-3xl' />
              <div className='absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-purple-100 opacity-50 blur-3xl' />

              <Image
                src='/images/Benefitsection.png'
                alt='Dashboard Preview'
                width={800}
                height={600}
                className='border-border/60 relative z-10 w-full rounded-2xl border shadow-2xl'
              />

              <div className='border-border/60 absolute -right-6 -bottom-6 z-20 hidden rounded-xl border bg-white p-4 shadow-xl md:block'>
                <div className='flex items-center gap-3'>
                  <div className='text-brand-success flex size-10 items-center justify-center rounded-full bg-green-100'>
                    <TrendingUp className='size-6' />
                  </div>
                  <div>
                    <p className='text-body-text text-xs'>Performance</p>
                    <p className='text-heading-text text-sm font-bold'>+24% Efficiency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className='w-full lg:w-1/2'>
            <h2 className='text-heading-text mb-6 text-3xl font-bold'>Why Choose SIMPATIC?</h2>
            <p className='text-body-text mb-10 text-lg'>
              Built to address the unique challenges of clinical education, ensuring accuracy,
              transparency, and efficiency.
            </p>

            <div className='space-y-8'>
              <div className='flex gap-5'>
                <div className='bg-primary-light text-brand-primary flex size-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50'>
                  <Activity className='size-6' />
                </div>
                <div>
                  <h3 className='text-heading-text mb-2 text-lg font-bold'>Real-Time Tracking</h3>
                  <p className='text-body-text leading-relaxed'>
                    Monitor progress instantly as clinical activities are logged. No more lost
                    paperwork or delayed assessments.
                  </p>
                </div>
              </div>

              <div className='flex gap-5'>
                <div className='bg-primary-light text-brand-primary flex size-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50'>
                  <Calculator className='size-6' />
                </div>
                <div>
                  <h3 className='text-heading-text mb-2 text-lg font-bold'>
                    Automated Grading Weightage
                  </h3>
                  <p className='text-body-text leading-relaxed'>
                    System automatically calculates final scores based on the configured weightage:{' '}
                    <span className='text-heading-text rounded bg-blue-50 px-2 py-0.5 font-bold'>
                      20% Pre-clinical
                    </span>{' '}
                    and{' '}
                    <span className='text-heading-text rounded bg-blue-50 px-2 py-0.5 font-bold'>
                      80% Clinical
                    </span>{' '}
                    phase.
                  </p>
                </div>
              </div>

              <div className='flex gap-5'>
                <div className='bg-primary-light text-brand-primary flex size-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50'>
                  <MapPin className='size-6' />
                </div>
                <div>
                  <h3 className='text-heading-text mb-2 text-lg font-bold'>
                    Location-Based Attendance
                  </h3>
                  <p className='text-body-text leading-relaxed'>
                    Ensure integrity with GPS-verified attendance for clinical rotations at
                    affiliated hospitals and clinics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
