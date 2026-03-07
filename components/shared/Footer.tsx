'use client';

import Link from 'next/link';
import {
  GraduationCap,
  Stethoscope,
  Settings,
  Hospital,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Droplets,
  Camera,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer id='portals' className='bg-[#1a2432] pt-20 pb-10 text-white'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Portal Links Grid */}
        <div className='mb-20 grid gap-6 md:grid-cols-3'>
          {/* Student Portal */}
          <div className='group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/10'>
            <GraduationCap className='mx-auto mb-4 size-10 text-4xl text-blue-400 transition-transform group-hover:scale-110' />
            <h3 className='mb-2 text-xl font-bold'>Student Portal</h3>
            <p className='mb-4 text-sm text-gray-400'>
              Access your dashboard, logbooks, and grades.
            </p>
            <Link href='/auth/login'>
              <button className='bg-brand-primary hover:bg-brand-primary/90 w-full cursor-pointer rounded-lg py-2 font-medium transition-colors'>
                Login as Student
              </button>
            </Link>
          </div>

          {/* Lecturer Portal */}
          <div className='group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/10'>
            <Stethoscope className='mx-auto mb-4 size-10 text-4xl text-purple-400 transition-transform group-hover:scale-110' />
            <h3 className='mb-2 text-xl font-bold'>Lecturer Portal</h3>
            <p className='mb-4 text-sm text-gray-400'>
              Manage assessments and review student progress.
            </p>
            <Link href='/auth/login'>
              <button className='w-full cursor-pointer rounded-lg bg-white py-2 font-medium text-[#1a2432] transition-colors hover:bg-gray-100'>
                Login as Lecturer
              </button>
            </Link>
          </div>

          {/* Admin Portal */}
          <div className='group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/10'>
            <Settings className='mx-auto mb-4 size-10 text-4xl text-orange-400 transition-transform group-hover:scale-110' />
            <h3 className='mb-2 text-xl font-bold'>Admin Portal</h3>
            <p className='mb-4 text-sm text-gray-400'>
              System configuration and academic reporting.
            </p>
            <Link href='/auth/admin/login'>
              <button className='w-full cursor-pointer rounded-lg border border-white/30 bg-transparent py-2 font-medium transition-colors hover:bg-white/10'>
                Login as Admin
              </button>
            </Link>
          </div>
        </div>

        {/* Footer Bottom Content */}
        <div className='grid gap-8 border-t border-white/10 pt-10 md:grid-cols-4'>
          <div className='md:col-span-2'>
            <div className='mb-6 flex items-center gap-3'>
              <div className='bg-brand-primary flex size-8 items-center justify-center rounded-lg text-white'>
                <Hospital className='size-5 text-xl' />
              </div>
              <span className='text-xl font-bold tracking-tight'>SIMPATIC</span>
            </div>
            <p className='mb-6 max-w-sm text-sm leading-relaxed text-gray-400'>
              Advancing medical education through technology. SIMPATIC ensures a seamless clinical
              learning experience for the next generation of healthcare professionals.
            </p>
            <div className='flex gap-4'>
              <a href='#' className='text-gray-400 transition-colors hover:text-white'>
                <Linkedin className='size-5' />
              </a>
              <a href='#' className='text-gray-400 transition-colors hover:text-white'>
                <Droplets className='size-5' />
              </a>
              <a href='#' className='text-gray-400 transition-colors hover:text-white'>
                <Camera className='size-5' />
              </a>
            </div>
          </div>

          <div>
            <h4 className='mb-4 text-lg font-bold'>Contact Us</h4>
            <ul className='space-y-3 text-sm text-gray-400'>
              <li className='flex items-start gap-3'>
                <MapPin className='text-brand-primary mt-0.5 size-5 text-lg' />
                <span>
                  Faculty of Medicine,
                  <br />
                  University Medical Center
                  <br />
                  Jl. Kesehatan No. 123
                </span>
              </li>
              <li className='flex items-center gap-3'>
                <Phone className='text-brand-primary size-5 text-lg' />
                <span>+62 21 555-0123</span>
              </li>
              <li className='flex items-center gap-3'>
                <Mail className='text-brand-primary size-5 text-lg' />
                <span>support@simpatic.edu</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='mb-4 text-lg font-bold'>Quick Links</h4>
            <ul className='space-y-2 text-sm text-gray-400'>
              <li>
                <a href='#' className='hover:text-brand-primary transition-colors'>
                  About Us
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-brand-primary transition-colors'>
                  Help Center
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-brand-primary transition-colors'>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-brand-primary transition-colors'>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-500'>
          <p>© 2026 SIMPATIC System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
