'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Hospital, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const dashboardUrl =
    user?.role === 'student'
      ? '/dashboard/mahasiswa'
      : user?.role === 'lecturer'
        ? '/dashboard/dosen'
        : '/dashboard/admin';

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#study-program', label: 'Study Program' },
  ];

  return (
    <header className='sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-sm'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex h-20 items-center justify-between'>
          {/* Logo */}
          <Link href='/' className='flex items-center gap-3'>
            <div className='bg-brand-primary flex size-10 items-center justify-center rounded-xl text-white shadow-lg'>
              <Hospital className='size-6' />
            </div>
            <div>
              <span className='text-heading-text block text-xl font-bold tracking-tight'>
                SIMPATIC
              </span>
              <span className='text-body-text block text-xs font-medium tracking-wider uppercase'>
                Medical Academy System
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className='hidden items-center space-x-8 md:flex'>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className='text-body-text hover:text-brand-primary font-medium transition-colors'
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='ghost' className='relative h-10 w-10 rounded-full'>
                    <Avatar className='h-10 w-10 border border-gray-200 shadow-sm'>
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.profile?.name || 'User'}`}
                        alt={user?.profile?.name || 'User'}
                      />
                      <AvatarFallback className='bg-brand-primary/10 text-brand-primary'>
                        {user?.profile?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-56' align='end' forceMount>
                  <DropdownMenuLabel className='font-normal'>
                    <div className='flex flex-col space-y-1'>
                      <p className='text-sm leading-none font-medium'>{user?.profile?.name}</p>
                      <p className='text-muted-foreground text-xs leading-none'>
                        {user?.role === 'student'
                          ? user?.profile?.nim || user?.email
                          : user?.role === 'lecturer'
                            ? user?.profile?.nik || user?.email
                            : user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={dashboardUrl} className='cursor-pointer'>
                      <LayoutDashboard className='mr-2 h-4 w-4' />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => logout()}
                    className='cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-700'
                  >
                    <LogOut className='mr-2 h-4 w-4' />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href='/auth/login'>
                <Button className='bg-brand-primary hover:bg-brand-primary/90 shadow-brand-primary/20 h-auto rounded-lg px-5 py-2.5 font-medium text-white shadow-md transition-colors'>
                  Login
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className='flex items-center md:hidden'>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='text-heading-text hover:text-brand-primary p-2'
            >
              {isMobileMenuOpen ? <X className='size-6' /> : <Menu className='size-6' />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className='border-border/40 absolute inset-x-0 top-20 border-b bg-white/95 px-4 py-4 shadow-lg backdrop-blur-sm md:hidden'>
          <nav className='flex flex-col space-y-4'>
            {isAuthenticated ? (
              <>
                <div className='border-b border-gray-100 pb-4'>
                  <div className='flex items-center px-2'>
                    <Avatar className='h-10 w-10 border border-gray-200'>
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.profile?.name || 'User'}`}
                        alt={user?.profile?.name || 'User'}
                      />
                      <AvatarFallback className='bg-brand-primary/10 text-brand-primary'>
                        {user?.profile?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className='ml-3'>
                      <div className='text-base font-medium text-gray-800'>
                        {user?.profile?.name}
                      </div>
                      <div className='text-sm font-medium text-gray-500'>
                        {user?.role === 'student'
                          ? user?.profile?.nim || user?.email
                          : user?.role === 'lecturer'
                            ? user?.profile?.nik || user?.email
                            : user?.email}
                      </div>
                    </div>
                  </div>
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className='text-body-text hover:text-brand-primary px-2 font-medium transition-colors'
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className='pt-2'>
                  <Link
                    href={dashboardUrl}
                    className='flex w-full items-center rounded-md px-2 py-2 text-base font-medium text-gray-900 hover:bg-gray-50'
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className='mr-3 h-5 w-5 text-gray-400' />
                    Dashboard{' '}
                    {user?.role === 'student'
                      ? 'Mahasiswa'
                      : user?.role === 'lecturer'
                        ? 'Dosen'
                        : 'Admin'}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className='flex w-full items-center rounded-md px-2 py-2 text-left text-base font-medium text-red-600 hover:bg-red-50'
                  >
                    <LogOut className='mr-3 h-5 w-5 text-red-500' />
                    Log out
                  </button>
                </div>
              </>
            ) : (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className='text-body-text hover:text-brand-primary px-2 font-medium transition-colors'
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className='px-2 pt-2'>
                  <Link href='/auth/login' onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className='bg-brand-primary hover:bg-brand-primary/90 w-full rounded-lg font-medium text-white'>
                      Login
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
