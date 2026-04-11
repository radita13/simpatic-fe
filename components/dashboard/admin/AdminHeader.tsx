'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import { Bell, Menu } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface AdminHeaderProps {
  onMenuClick?: () => void;
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { user } = useAuth();
  const pathname = usePathname();

  let pageTitle = 'Dashboard';
  if (pathname.includes('/pces')) pageTitle = 'PCES';
  else if (pathname.includes('/academic-periods')) pageTitle = 'Periode Akademik';
  else if (pathname.includes('/courses')) pageTitle = 'Mata Kuliah';
  else if (pathname.includes('/classes')) pageTitle = 'Kelas';
  else if (pathname.includes('/lecturer')) pageTitle = 'Dosen';
  else if (pathname.includes('/student')) pageTitle = 'Mahasiswa';
  else if (pathname.includes('/hospitals')) pageTitle = 'Rumah Sakit';
  else if (pathname.includes('/stase/templates')) pageTitle = 'Template Penilaian Stase';
  else if (pathname.includes('/stase')) pageTitle = 'Stase';
  else if (pathname.includes('/quiz')) pageTitle = 'Quiz';
  else if (pathname.includes('/plotting')) pageTitle = 'Plotting Kelas';

  return (
    <header className='sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8'>
      <div className='flex items-center gap-3'>
        <button className='p-2 text-slate-500 hover:text-slate-700 md:hidden' onClick={onMenuClick}>
          <Menu className='size-6' />
        </button>
        <h1 className='text-heading-text text-xl font-bold md:text-2xl'>{pageTitle}</h1>
      </div>

      <div className='flex items-center gap-4 md:gap-6'>
        <button className='relative text-slate-500 hover:text-slate-700'>
          <Bell className='size-5' />
          {/* Notification Dot */}
          <span className='absolute top-0 right-0 block size-2 rounded-full bg-red-500 ring-2 ring-white'></span>
        </button>

        <div className='flex items-center gap-3 border-l border-slate-200 pl-4 md:pl-6'>
          <div className='hidden text-right sm:block'>
            <p className='text-sm font-bold text-slate-900'>
              {user?.profile?.name || 'Admin Akademik'}
            </p>
            <p className='text-xs font-medium text-slate-500'>{user?.email || 'admin@gmail.com'}</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className='cursor-pointer rounded-full outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:pointer-events-none'>
                <Avatar className='h-10 w-10 border border-slate-200 transition-transform hover:scale-105 sm:hover:scale-100'>
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.profile?.name || 'Admin'}`}
                    alt={user?.profile?.name || 'Admin'}
                  />
                  <AvatarFallback className='bg-blue-100 font-bold text-blue-600'>
                    {user?.profile?.name?.charAt(0) || 'A'}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-56'>
              <DropdownMenuLabel className='flex flex-col sm:hidden'>
                <span className='text-sm font-bold text-slate-900'>
                  {user?.profile?.name || 'Admin Akademik'}
                </span>
                <span className='text-xs font-medium text-slate-500'>
                  {user?.email || 'admin@gmail.com'}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
