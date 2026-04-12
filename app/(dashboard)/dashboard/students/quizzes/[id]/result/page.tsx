'use client';

import React from 'react';
import QuizResultView from '@/components/dashboard/students/quizzes/QuizResultView';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuizResult } from '@/hooks/students/useQuizResult';
import { Skeleton } from '@/components/ui/skeleton';

export default function QuizResultPage() {
  const params = useParams();
  const attemptId = params?.id as string;
  const { result, loading } = useQuizResult(attemptId);

  return (
    <div className='container w-full space-y-8'>
      <div className='flex items-center gap-4'>
        <Link
          href='/dashboard/students/quizzes'
          className='flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
        >
          <ChevronLeft className='h-5 w-5' />
        </Link>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900 dark:text-white'>
            Hasil Evaluasi
          </h1>
          <p className='text-sm text-slate-500'>Detail nilai dan review pengerjaan kuis.</p>
        </div>
      </div>

      {loading ? (
        <div className='space-y-6'>
          <Skeleton className='h-40 w-full rounded-2xl' />
          <Skeleton className='h-80 w-full rounded-2xl' />
        </div>
      ) : result ? (
        <QuizResultView result={result} />
      ) : (
        <div className='py-20 text-center'>
            <p className='text-slate-500'>Data hasil kuis tidak ditemukan.</p>
        </div>
      )}
    </div>
  );
}
