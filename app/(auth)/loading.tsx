import { Skeleton } from '@/components/ui/skeleton';

export default function AuthLoading() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950'>
      <div className='w-full max-w-[400px] space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <div className='space-y-2 text-center'>
          <Skeleton className='mx-auto h-8 w-[150px]' />
          <Skeleton className='mx-auto h-4 w-[250px]' />
        </div>
        <div className='space-y-4'>
          <div className='space-y-2'>
            <Skeleton className='h-4 w-[100px]' />
            <Skeleton className='h-10 w-full' />
          </div>
          <div className='space-y-2'>
            <Skeleton className='h-4 w-[100px]' />
            <Skeleton className='h-10 w-full' />
          </div>
          <Skeleton className='h-10 w-full' />
        </div>
      </div>
    </div>
  );
}
