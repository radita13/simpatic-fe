'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/utils';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, BookOpen, LogOut, X, FileText, MapPin, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const MENU_GROUPS = [
  {
    title: 'OPERASIONAL KLINIS',
    items: [
      {
        title: 'Presensi Harian',
        href: '/dashboard/students/attendance',
        icon: MapPin,
      },
      {
        title: 'Laporan Stase',
        href: '/dashboard/students/reports',
        icon: FileText,
      },
    ],
  },
  {
    title: 'AKADEMIK',
    items: [
      {
        title: 'Daftar Quiz',
        href: '/dashboard/students/quizzes',
        icon: BookOpen,
      },
      {
        title: 'Status Pra-Klinik',
        href: '/dashboard/students/pra-klinik',
        icon: CheckCircle2,
      },
    ],
  },
];

interface StudentSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function StudentSidebar({ isOpen, onClose }: StudentSidebarProps) {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-300',
        isOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full',
        'md:w-20 md:translate-x-0 lg:w-64',
      )}
    >
      {/* Brand Header */}
      <div className='flex h-20 items-center justify-between border-b border-transparent px-4 md:justify-center'>
        <Link href='/' className='flex items-center gap-3'>
          <div className='flex shrink-0 items-center justify-center rounded-xl'>
            <Image src='/images/logo.png' alt='Logo' width={35} height={35} />
          </div>
          <span className='text-heading-text block text-xl font-bold tracking-tight md:hidden lg:block'>
            SIMPATIK
          </span>
        </Link>
        <button className='block text-slate-500 md:hidden' onClick={onClose}>
          <X className='size-5' />
        </button>
      </div>

      <TooltipProvider delayDuration={100}>
        {/* Main Dashboard Link */}
        <div className='px-4 pt-6 md:px-2 lg:px-4'>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href='/dashboard/students'
                className={cn(
                  'flex items-center gap-3 rounded-lg py-3 text-sm font-semibold transition-colors',
                  'justify-start px-4 md:justify-center md:px-2 lg:justify-start lg:px-4',
                  pathname === '/dashboard/students'
                    ? 'border-l-4 border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                )}
              >
                <LayoutDashboard className='size-5 shrink-0' />
                <span className='block md:hidden lg:block'>Overview</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side='right' className='md:block lg:hidden'>
              <p className='text-xs font-bold'>Overview</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Navigation Links */}
        <div className='flex-1 overflow-y-auto px-4 py-6 md:px-2 lg:px-4'>
          {MENU_GROUPS.map((group, groupIdx) => (
            <div key={groupIdx} className='mb-8'>
              <h3 className='mb-4 block px-4 text-xs font-bold tracking-wider text-slate-400 uppercase md:hidden lg:block'>
                {group.title}
              </h3>
              <div className='mb-4 hidden justify-center md:flex lg:hidden'>
                <div className='h-px w-8 bg-slate-200' />
              </div>
              <ul className='space-y-1.5'>
                {group.items.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <div className='md:hidden lg:block'>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                'flex w-full items-center gap-3 rounded-lg border-l-4 py-2.5 text-sm font-semibold transition-all duration-200',
                                'justify-start px-4 md:justify-center md:px-2 lg:justify-start lg:px-4',
                                isActive
                                  ? 'border-blue-600 bg-blue-50/80 text-blue-600'
                                  : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                              )}
                            >
                              <item.icon
                                className={cn(
                                  'size-5 shrink-0',
                                  isActive ? 'text-blue-600' : 'text-slate-500',
                                )}
                              />
                              <span className='block flex-1 md:hidden lg:block'>{item.title}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side='right' className='md:block lg:hidden'>
                            <p className='text-xs font-bold'>{item.title}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      {/* Mini Sidebar Version (MD only) */}
                      <div className='hidden md:block lg:hidden'>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                'flex w-full cursor-pointer items-center justify-center rounded-lg border-l-4 py-2.5 text-sm font-semibold transition-all duration-200',
                                isActive
                                  ? 'border-blue-600 bg-blue-50/80 text-blue-600'
                                  : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                              )}
                            >
                              <item.icon
                                className={cn(
                                  'size-5 shrink-0',
                                  isActive ? 'text-blue-600' : 'text-slate-500',
                                )}
                              />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side='right'>
                            <p className='text-xs font-bold'>{item.title}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <div className='border-t border-slate-200 p-4 md:p-2 lg:p-4'>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => logout(false, '/auth/login')}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-3 rounded-lg py-3 text-sm font-bold text-red-600 transition-colors hover:bg-red-50',
                  'justify-start px-4 md:justify-center md:px-2 lg:justify-start lg:px-4',
                )}
              >
                <LogOut className='size-5 shrink-0' />
                <span className='block md:hidden lg:block'>Logout</span>
              </button>
            </TooltipTrigger>
            <TooltipContent side='right' className='md:block lg:hidden'>
              <p className='text-xs font-bold'>Logout</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </aside>
  );
}
