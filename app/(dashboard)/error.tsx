'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Dashboard Boundary Error:', error);
  }, [error]);

  return (
    <div className='flex h-full min-h-[50vh] flex-col items-center justify-center space-y-4 p-8 text-center'>
      <h2 className='text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100'>
        Oops! Something went wrong
      </h2>
      <p className='max-w-[500px] text-slate-500 dark:text-slate-400'>
        {error.message || 'An unexpected error occurred while loading the dashboard.'}
      </p>
      <Button onClick={() => reset()} variant='default'>
        Try again
      </Button>
    </div>
  );
}
