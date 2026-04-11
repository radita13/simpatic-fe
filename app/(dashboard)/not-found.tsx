import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardNotFound() {
  return (
    <div className='flex h-full min-h-[50vh] flex-col items-center justify-center space-y-4 p-8 text-center'>
      <h2 className='text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100'>
        404 - Not Found
      </h2>
      <p className='max-w-[500px] text-slate-500 dark:text-slate-400'>
        The dashboard resource you are looking for does not exist, has been moved, or you don&apos;t
        have permission to view it.
      </p>
      <Button asChild variant='default'>
        <Link href='/'>Return to Home</Link>
      </Button>
    </div>
  );
}
