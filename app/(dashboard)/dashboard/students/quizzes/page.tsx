'use client';

import QuizList from '@/components/dashboard/students/quizzes/QuizList';

export default function QuizzesPage() {
  return (
    <div className='container w-full space-y-8'>
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900 dark:text-white'>
            Kuis & Evaluasi
          </h1>
          <p className='text-sm text-slate-500 dark:text-slate-400'>
            Daftar kuis dan ujian yang tersedia untuk mata kuliah Anda.
          </p>
        </div>
      </div>

      <div className='rounded-2xl bg-slate-50 dark:bg-slate-900/50'>
        <QuizList />
      </div>
    </div>
  );
}
