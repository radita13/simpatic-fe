'use client';

import React from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  GraduationCap,
  ChevronRight,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils/utils';
import { useQuizManager } from '@/hooks/students/useQuizManager';
import { Skeleton } from '@/components/ui/skeleton';

export default function QuizList() {
  const { loading, offerings, selectedOffering, quizzes, selectOffering, clearSelection } =
    useQuizManager();

  if (loading && offerings.length === 0) {
    return (
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className='h-[300px] w-full rounded-2xl' />
        ))}
      </div>
    );
  }

  // VIEW 1: Course Selection (Enrollments)
  if (!selectedOffering) {
    return (
      <div className='space-y-6'>
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {offerings.map((offering) => (
            <Card
              key={offering.courseOffering.id}
              className='group hover:border-primary/50 relative flex cursor-pointer flex-col overflow-hidden border-slate-200 p-0 transition-all hover:shadow-xl dark:border-slate-800'
              onClick={() => selectOffering(offering)}
            >
              <div className='from-primary/5 absolute inset-0 bg-linear-to-br to-transparent opacity-0 transition-opacity group-hover:opacity-100' />

              <CardHeader className='p-4'>
                <div className='bg-primary/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-2xl'>
                  <GraduationCap className='h-6 w-6' />
                </div>
                <CardTitle className='group-hover:text-primary text-xl leading-snug transition-colors'>
                  {offering.courseOffering?.course?.name}
                </CardTitle>
                <CardDescription className='font-mono text-xs font-bold tracking-widest text-slate-400 uppercase'>
                  {offering.courseOffering?.course?.code}
                </CardDescription>
              </CardHeader>

              <CardContent className='flex-1 pb-8'>
                <div className='flex items-center gap-3 text-sm text-slate-500'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800'>
                    <User className='h-4 w-4 text-slate-400' />
                  </div>
                  <span>
                    {offering.courseOffering?.lecturerAssignments?.find((a: { isPic: boolean }) => a.isPic)
                      ?.lecturer?.name ||
                      offering.courseOffering?.lecturerAssignments?.[0]?.lecturer?.name ||
                      'Dosen Pengampu'}
                  </span>
                </div>
              </CardContent>

              <CardFooter className='border-t bg-slate-50/50 p-4 pb-5 dark:bg-slate-900/50'>
                <div className='text-primary flex w-full items-center justify-between text-sm font-bold'>
                  <span>Pilih Mata Kuliah</span>
                  <ChevronRight className='h-4 w-4' />
                </div>
              </CardFooter>
            </Card>
          ))}

          {offerings.length === 0 && (
            <div className='col-span-full flex flex-col items-center justify-center py-20 text-center'>
              <div className='mb-4 rounded-full bg-slate-100 p-6 dark:bg-slate-800'>
                <BookOpen className='h-12 w-12 text-slate-300' />
              </div>
              <h3 className='text-xl font-bold text-slate-800 dark:text-slate-200'>
                Tidak Ada Mata Kuliah Aktif
              </h3>
              <p className='text-slate-500'>
                Anda belum terdaftar di mata kuliah manapun untuk periode ini.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // VIEW 2: Quiz Listing for Selected Course
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <Button
          variant='ghost'
          onClick={clearSelection}
          className='hover:text-primary -ml-4 gap-2 text-slate-500'
        >
          <ChevronLeft className='h-4 w-4' />
          Kembali ke Daftar Mata Kuliah
        </Button>
        <div className='text-right'>
          <p className='text-xs font-bold tracking-widest text-slate-400 uppercase'>
            Mata Kuliah Diambil
          </p>
          <p className='font-bold text-slate-900 dark:text-white'>
            {selectedOffering.courseOffering?.course?.name}
          </p>
        </div>
      </div>

      {loading ? (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {[1, 2].map((i) => (
            <Skeleton key={i} className='h-[250px] w-full rounded-2xl' />
          ))}
        </div>
      ) : (
        <div className='grid gap-6 text-left md:grid-cols-2 lg:grid-cols-3'>
          {quizzes.map((quiz) => (
            <Card
              key={quiz.id}
              className='group flex flex-col overflow-hidden border-slate-200 p-0 pt-6 transition-all hover:shadow-lg dark:border-slate-800'
            >
              <CardHeader className='space-y-4'>
                <div className='flex items-start justify-between'>
                  <Badge
                    variant='outline'
                    className={cn(
                      'font-medium tracking-wider uppercase',
                      quiz.type === 'MULTIPLE_CHOICE'
                        ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-900/20'
                        : quiz.type === 'ESSAY'
                          ? 'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-900/20'
                          : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-900/20',
                    )}
                  >
                    {quiz.type.replace('_', ' ')}
                  </Badge>

                  {quiz.myAttempt?.finalScore !== null && quiz.myAttempt?.isGraded ? (
                    <CheckCircle2 className='h-5 w-5 text-green-500' />
                  ) : quiz.myAttempt ? (
                    <Clock className='h-5 w-5 text-amber-500' />
                  ) : null}
                </div>

                <div className='space-y-2'>
                  <CardTitle className='group-hover:text-primary line-clamp-1 transition-colors'>
                    {quiz.title}
                  </CardTitle>
                  <CardDescription className='line-clamp-2 h-10'>
                    {quiz.description}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className='flex-1 space-y-4'>
                <div className='flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400'>
                  <div className='flex items-center gap-2'>
                    <Calendar className='h-4 w-4' />
                    <span>
                      Deadline:{' '}
                      {quiz.deadline
                        ? new Date(quiz.deadline).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'Tidak ada deadline'}
                    </span>
                  </div>
                </div>

                {quiz.myAttempt?.finalScore !== null && quiz.myAttempt?.isGraded && (
                  <div className='rounded-lg bg-green-50 p-3 text-center dark:bg-green-900/20'>
                    <span className='text-xs font-semibold tracking-wider text-green-700 uppercase dark:text-green-400'>
                      Nilai Akhir
                    </span>
                    <p className='text-2xl font-bold text-green-700 dark:text-green-400'>
                      {quiz.myAttempt.finalScore}
                    </p>
                  </div>
                )}

                {quiz.myAttempt && !quiz.myAttempt.isGraded && (
                  <div className='flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'>
                    <AlertCircle className='h-4 w-4' />
                    <span className='text-xs font-medium'>Menunggu penilaian essay</span>
                  </div>
                )}
              </CardContent>

              <CardFooter className='bg-slate-50/50 p-4 dark:bg-slate-900/50'>
                {!quiz.myAttempt ? (
                  <Button asChild className='w-full'>
                    <Link href={`/dashboard/students/quizzes/${quiz.id}/take`}>
                      Mulai Kerjakan
                      <ArrowRight className='ml-2 h-4 w-4' />
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant='outline' className='w-full'>
                    <Link href={`/dashboard/students/quizzes/${quiz.myAttempt.id}/result`}>
                      Lihat Hasil
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}

          {quizzes.length === 0 && (
            <div className='col-span-full py-12 text-center'>
              <AlertCircle className='mx-auto mb-4 h-10 w-10 text-slate-300' />
              <p className='text-slate-500'>Belum ada kuis yang tersedia untuk mata kuliah ini.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
