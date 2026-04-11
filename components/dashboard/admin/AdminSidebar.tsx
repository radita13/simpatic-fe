'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils/utils';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  Building2,
  Map,
  LogOut,
  X,
  FileText,
  School,
  CalendarRange,
  ChevronDown,
  Network,
} from 'lucide-react';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const MENU_GROUPS = [
  {
    title: 'DATA AKADEMIK',
    items: [
      {
        title: 'Periode Akademik',
        href: '/dashboard/admin/academic-periods',
        icon: CalendarRange,
      },
      {
        title: 'Mata Kuliah',
        href: '/dashboard/admin/courses',
        icon: BookOpen,
        subItems: [
          { title: 'Data Master MK', href: '/dashboard/admin/courses' },
          { title: 'Offering MK', href: '/dashboard/admin/courses/offerings' },
        ],
      },
      { title: 'Dosen', href: '/dashboard/admin/lecturer', icon: Users },
      { title: 'Mahasiswa', href: '/dashboard/admin/student', icon: GraduationCap },
      { title: 'Kelas', href: '/dashboard/admin/classes', icon: School },
      { title: 'Plotting Kelas', href: '/dashboard/admin/plotting', icon: Network },
    ],
  },
  {
    title: 'KLINIS STASE',
    items: [
      { title: 'Rumah Sakit', href: '/dashboard/admin/hospitals', icon: Building2 },
      { title: 'Stase', href: '/dashboard/admin/stase', icon: Map },
      { title: 'Template Penilaian', href: '/dashboard/admin/stase/templates', icon: FileText },
    ],
  },
  {
    title: 'PRA KLINIK',
    items: [
      {
        title: 'PCES',
        href: '/dashboard/admin/pces',
        icon: FileText,
        subItems: [
          { title: 'Template PCES', href: '/dashboard/admin/pces' },
          { title: 'Kelulusan Tahap', href: '/dashboard/admin/pces/graduation' },
        ],
      },
    ],
  },
];

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { logout } = useAuth();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // Current full URL for comparison
  const currentFullUrl = `${pathname}${searchParams.toString() ? '?' + searchParams.toString() : ''}`;

  // Auto-expand menu based on pathname
  useEffect(() => {
    const parentMenu = MENU_GROUPS.flatMap((g) => g.items).find((item) =>
      item.subItems?.some((sub) => pathname.startsWith(sub.href)),
    );
    if (parentMenu) {
      // Small delay to avoid "cascading renders" lint warning
      const timeoutId = setTimeout(() => {
        setExpandedItems((prev) =>
          prev.includes(parentMenu.href!) ? prev : [...prev, parentMenu.href!],
        );
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [pathname]);

  const toggleExpand = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href],
    );
  };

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
                href='/dashboard/admin'
                className={cn(
                  'flex items-center gap-3 rounded-lg py-3 text-sm font-semibold transition-colors',
                  'justify-start px-4 md:justify-center md:px-2 lg:justify-start lg:px-4',
                  pathname === '/dashboard/admin'
                    ? 'border-l-4 border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                )}
              >
                <LayoutDashboard className='size-5 shrink-0' />
                <span className='block md:hidden lg:block'>Dashboard</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side='right' className='md:block lg:hidden'>
              <p className='text-xs font-bold'>Dashboard</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Navigation Links */}
        <div className='flex-1 overflow-y-auto px-4 py-6 md:px-2 lg:px-4'>
          {(() => {
            const allItems = MENU_GROUPS.flatMap((g) => g.items);
            const activeItem = allItems
              .filter((i) => pathname === i.href || pathname.startsWith(i.href + '/'))
              .sort((a, b) => b.href.length - a.href.length)[0];

            return MENU_GROUPS.map((group, groupIdx) => (
              <div key={groupIdx} className='mb-8'>
                <h3 className='mb-4 block px-4 text-xs font-bold tracking-wider text-slate-400 uppercase md:hidden lg:block'>
                  {group.title}
                </h3>
                <div className='mb-4 hidden justify-center md:flex lg:hidden'>
                  <div className='h-px w-8 bg-slate-200' />
                </div>
                <ul className='space-y-1.5'>
                {group.items.map((item) => {
                  const hasSubItems = item.subItems && item.subItems.length > 0;
                  const isExpanded = expandedItems.includes(item.href);
                  const isActive = activeItem?.href === item.href;
                  const isParentActive = isActive;

                  // Dropdown contents for mini sidebar
                  const miniSubMenu = hasSubItems ? (
                    <DropdownMenuContent
                      side='right'
                      align='start'
                      sideOffset={16}
                      className='w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl'
                    >
                      <div className='mb-2 px-2 py-1.5'>
                        <p className='text-[12px] font-bold text-slate-400 uppercase'>
                          {item.title}
                        </p>
                      </div>
                      {item.subItems?.map((sub) => {
                        const isSubActive = currentFullUrl === sub.href || pathname === sub.href;
                        return (
                          <DropdownMenuItem
                            key={sub.href}
                            asChild
                            className={cn(
                              'cursor-pointer rounded-lg px-3 py-2 text-xs font-bold transition-colors',
                              isSubActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600',
                            )}
                          >
                            <Link href={sub.href}>{sub.title}</Link>
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuContent>
                  ) : null;

                  return (
                    <li key={item.href}>
                      {/* Responsive Logic: Dropdown on Mini, Accordion on Large */}
                      <div className='md:hidden lg:block'>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className='relative flex flex-col'>
                              {hasSubItems ? (
                                <div
                                  onClick={(e) => {
                                    e.preventDefault();
                                    toggleExpand(item.href);
                                  }}
                                  className={cn(
                                    'flex w-full cursor-pointer items-center gap-3 rounded-lg border-l-4 py-2.5 text-sm font-semibold transition-all duration-200',
                                    'justify-start px-4 md:justify-center md:px-2 lg:justify-start lg:px-4',
                                    isParentActive
                                      ? 'border-blue-600 bg-blue-50/80 text-blue-600'
                                      : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                                  )}
                                >
                                  <item.icon
                                    className={cn(
                                      'size-5 shrink-0',
                                      isParentActive ? 'text-blue-600' : 'text-slate-500',
                                    )}
                                  />
                                  <span className='block flex-1 md:hidden lg:block'>
                                    {item.title}
                                  </span>
                                  <ChevronDown
                                    className={cn(
                                      'size-4 transition-transform duration-300 md:hidden lg:block',
                                      isExpanded && 'rotate-180',
                                    )}
                                  />
                                </div>
                              ) : (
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
                                  <span className='block flex-1 md:hidden lg:block'>
                                    {item.title}
                                  </span>
                                </Link>
                              )}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side='right' className='md:block lg:hidden'>
                            <p className='text-xs font-bold'>{item.title}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      {/* Mini Sidebar Version (MD only) */}
                      <div className='hidden md:block lg:hidden'>
                        {hasSubItems ? (
                          <DropdownMenu>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <DropdownMenuTrigger asChild>
                                  <button
                                    className={cn(
                                      'flex w-full cursor-pointer items-center justify-center rounded-lg border-l-4 py-2.5 text-sm font-semibold transition-all duration-200',
                                      isParentActive
                                        ? 'border-blue-600 bg-blue-50/80 text-blue-600'
                                        : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                                    )}
                                  >
                                    <item.icon
                                      className={cn(
                                        'size-5 shrink-0',
                                        isParentActive ? 'text-blue-600' : 'text-slate-500',
                                      )}
                                    />
                                  </button>
                                </DropdownMenuTrigger>
                              </TooltipTrigger>
                              <TooltipContent side='right'>
                                <p className='text-xs font-bold'>{item.title}</p>
                              </TooltipContent>
                            </Tooltip>
                            {miniSubMenu}
                          </DropdownMenu>
                        ) : (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Link
                                href={item.href}
                                className={cn(
                                  'flex w-full cursor-pointer items-center justify-center rounded-lg border-l-4 py-2.5 text-sm font-semibold transition-all duration-200',
                                  isParentActive
                                    ? 'border-blue-600 bg-blue-50/80 text-blue-600'
                                    : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                                )}
                              >
                                <item.icon
                                  className={cn(
                                    'size-5 shrink-0',
                                    isParentActive ? 'text-blue-600' : 'text-slate-500',
                                  )}
                                />
                              </Link>
                            </TooltipTrigger>
                            <TooltipContent side='right'>
                              <p className='text-xs font-bold'>{item.title}</p>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </div>

                      {/* Sub Items rendering with Smooth Dropdown */}
                      {hasSubItems && (
                        <div
                          className={cn(
                            'overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:hidden lg:block',
                            isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0',
                          )}
                        >
                          <ul className='mt-1 space-y-1 pl-9'>
                            {item.subItems?.map((sub) => {
                              const isSubActive =
                                currentFullUrl === sub.href || pathname === sub.href;
                              return (
                                <li key={sub.href} className='relative flex items-center py-0.5'>
                                  {/* L-shaped line (akar) */}
                                  <div className='absolute -top-3 -left-2 h-8 w-4 rounded-bl-lg border-b-2 border-l-2 border-slate-200' />

                                  <Link
                                    href={sub.href}
                                    className={cn(
                                      'ml-4 flex items-center gap-2 rounded-lg py-2 text-xs font-bold transition-colors',
                                      isSubActive
                                        ? 'text-blue-600'
                                        : 'text-slate-500 hover:text-slate-800',
                                    )}
                                  >
                                    {isSubActive && (
                                      <div className='size-1.5 shrink-0 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]' />
                                    )}
                                    {sub.title}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ));
        })()}
        </div>

        {/* Logout Button */}
        <div className='border-t border-slate-200 p-4 md:p-2 lg:p-4'>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => logout(false, '/auth/admin/login')}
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
