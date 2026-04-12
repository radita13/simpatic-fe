'use client';

import { useState } from 'react';
import StudentSidebar from '@/components/dashboard/students/StudentSidebar';
import StudentHeader from '@/components/dashboard/students/StudentHeader';

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className='flex min-h-screen bg-slate-50'>
      <StudentSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className='fixed inset-0 z-30 bg-slate-900/50 md:hidden'
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className='flex w-full flex-1 flex-col transition-all duration-300 md:ml-20 lg:ml-64'>
        <StudentHeader onMenuClick={() => setIsMobileMenuOpen(true)} />
        <main className='flex-1 overflow-x-hidden p-4 md:p-8'>{children}</main>
      </div>
    </div>
  );
}
