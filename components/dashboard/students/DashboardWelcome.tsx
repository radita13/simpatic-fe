'use client';

interface DashboardWelcomeProps {
  userName: string;
}

export default function DashboardWelcome({ userName }: DashboardWelcomeProps) {
  return (
    <div className='flex flex-col gap-2'>
      <h1 className='text-3xl font-black tracking-tight text-slate-900'>
        Selamat Datang, {userName}! 👋
      </h1>
      <p className='text-slate-500'>
        Pantau progres klinis dan selesaikan tugas akademik Anda hari ini.
      </p>
    </div>
  );
}
