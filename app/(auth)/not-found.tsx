import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AuthNotFound() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center space-y-4 bg-slate-50 p-4 text-center dark:bg-slate-950'>
      <div className='w-full max-w-[400px] space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <h2 className='text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100'>
          Page Not Found
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400'>
          The requested authentication page could not be found.
        </p>
        <Button asChild className='w-full'>
          <Link href='/auth/login'>Go to Login</Link>
        </Button>
      </div>
    </div>
  );
}
