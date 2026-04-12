'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Home,
  RotateCcw,
  Award,
  Star,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils/utils';
import { QuizAttempt, QuizAnswer } from '@/types/quiz';

interface QuizResultViewProps {
  result: QuizAttempt;
}

export default function QuizResultView({ result }: QuizResultViewProps) {
  const isPassed = (result.finalScore || 0) >= 70;

  // Calculate corrections
  const totalMCQ = result.answers?.filter((a: QuizAnswer) => a.question?.type === 'MULTIPLE_CHOICE').length || 0;
  const correctMCQ = result.answers?.filter((a: QuizAnswer) => a.question?.type === 'MULTIPLE_CHOICE' && (a.score || 0) > 0).length || 0;
  const wrongMCQ = totalMCQ - correctMCQ;

  const getGrade = (score: number) => {
    if (score >= 85) return 'A';
    if (score >= 75) return 'B';
    if (score >= 65) return 'C';
    if (score >= 50) return 'D';
    return 'E';
  };

  return (
    <div className='mx-auto max-w-4xl space-y-12'>
      {/* Score Celebration Header */}
      <div className='space-y-6 text-center'>
        <div className='relative inline-block'>
          <div
            className={cn(
              'flex h-40 w-40 items-center justify-center rounded-full border-8 bg-white shadow-2xl dark:bg-slate-900',
              isPassed
                ? 'border-green-100 dark:border-green-900/30'
                : 'border-red-100 dark:border-red-900/30',
            )}
          >
            <div className='text-center'>
              <span
                className={cn(
                  'block text-5xl font-black',
                  isPassed ? 'text-green-600' : 'text-red-600',
                )}
              >
                {result.finalScore !== null && result.finalScore !== undefined
                  ? Math.round(result.finalScore)
                  : Math.round(result.mcqScore ?? 0)}
              </span>
              <span className='text-xs font-bold tracking-tighter text-slate-400 uppercase'>
                Poin Total
              </span>
            </div>
          </div>
          <div
            className={cn(
              'absolute -top-4 -right-4 rounded-full p-3 shadow-lg',
              isPassed ? 'bg-green-500' : 'bg-red-500',
            )}
          >
            {isPassed ? (
              <Award className='h-8 w-8 text-white' />
            ) : (
              <XCircle className='h-8 w-8 text-white' />
            )}
          </div>
        </div>

        <div className='space-y-2'>
          <h1 className='text-3xl font-black text-slate-900 dark:text-white'>
            {isPassed ? 'Luar Biasa! Selamat!' : 'Tetap Semangat! Coba Lagi.'}
          </h1>
          <p className='mx-auto max-w-lg text-lg leading-relaxed text-slate-500 dark:text-slate-400'>
            {isPassed
              ? `Anda telah menyelesaikan kuis "${result.quiz?.title}" dengan hasil yang memuaskan.`
              : `Hasil kuis "${result.quiz?.title}" Anda berada di bawah ambang batas kelulusan. Pelajari materi kembali.`}
          </p>
        </div>
      </div>

      {/* Statistics Card */}
      <div className='grid gap-6 md:grid-cols-3'>
        <Card className='border-none bg-slate-300/50 shadow-none dark:bg-slate-800/50'>
          <CardContent className='pt-6 text-center text-left'>
            <CheckCircle2 className='mx-auto mb-2 h-6 w-6 text-green-500' />
            <span className='block text-2xl font-bold text-slate-900 dark:text-white'>
              {correctMCQ} / {totalMCQ}
            </span>
            <span className='text-xs font-medium tracking-widest text-slate-500 uppercase'>
              Benar (MCQ)
            </span>
          </CardContent>
        </Card>
        <Card className='border-none bg-slate-300/50 shadow-none dark:bg-slate-800/50'>
          <CardContent className='pt-6 text-center text-left'>
            <XCircle className='mx-auto mb-2 h-6 w-6 text-red-500' />
            <span className='block text-2xl font-bold text-slate-900 dark:text-white'>
              {wrongMCQ} / {totalMCQ}
            </span>
            <span className='text-xs font-medium tracking-widest text-slate-500 uppercase'>
              Salah (MCQ)
            </span>
          </CardContent>
        </Card>
        <Card className='border-none bg-slate-300/50 shadow-none dark:bg-slate-800/50'>
          <CardContent className='pt-6 text-center text-left'>
            <Star className='mx-auto mb-2 h-6 w-6 text-amber-500' />
            <span className='block text-2xl font-bold text-slate-900 dark:text-white'>
              {result.finalScore !== null && result.finalScore !== undefined ? getGrade(result.finalScore) : '-'}
            </span>
            <span className='text-xs font-medium tracking-widest text-slate-500 uppercase'>
              Grade Akhir
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Review Section */}
      <Card className='overflow-hidden border-slate-200 p-0 shadow-sm dark:border-slate-800'>
        <CardHeader className='border-b bg-slate-50/50 p-6 text-left dark:bg-slate-900/50'>
          <CardTitle className='text-lg'>Review Jawaban</CardTitle>
          <CardDescription>Evaluasi per soal yang telah dikerjakan.</CardDescription>
        </CardHeader>
        <CardContent className='divide-y p-0 text-left dark:divide-slate-800'>
          {result.answers?.map((answer: QuizAnswer, index: number) => (
            <div key={answer.id} className='space-y-4 p-6'>
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <span className='text-primary mb-1 block text-xs font-bold tracking-widest uppercase'>
                    Soal {index + 1} ({answer.question?.type || 'N/A'})
                  </span>
                  <p className='font-medium text-slate-800 dark:text-slate-200'>
                    {answer.question?.questionText || 'Informasi soal tidak tersedia'}
                  </p>
                </div>
                <Badge
                  className={cn(
                    'border-none',
                    (answer.score ?? 0) > 0
                      ? 'bg-green-100 text-green-700 hover:bg-green-100'
                      : 'bg-red-100 text-red-700 hover:bg-red-100',
                  )}
                >
                  {answer.score !== null && answer.score !== undefined ? `+${Math.round(answer.score)}` : 'N/A'}
                </Badge>
              </div>

              {answer.question?.type === 'MULTIPLE_CHOICE' ? (
                <div className='grid grid-cols-1 gap-3 text-sm md:grid-cols-2'>
                  <div className='rounded-xl border-l-4 border-slate-300 bg-slate-100 p-4 dark:bg-slate-800'>
                    <span className='mb-1 block text-[10px] font-bold tracking-tighter text-slate-400 uppercase'>
                      Jawaban Anda
                    </span>
                    <p className='font-semibold text-slate-700 dark:text-slate-300'>
                      {answer.selectedOption || '-'}.{' '}
                      {answer.question?.options
                        ?.find((o: string) => o.startsWith(answer.selectedOption || ''))
                        ?.substring(3) || '-'}
                    </p>
                  </div>
                  <div className='rounded-xl border-l-4 border-green-500 bg-green-50 p-4 dark:bg-green-900/20'>
                    <span className='mb-1 block text-[10px] font-bold tracking-tighter text-green-500 uppercase'>
                      Kunci Jawaban
                    </span>
                    <p className='font-semibold text-green-700 dark:text-green-400'>
                      {answer.question?.correctOption || '-'}.{' '}
                      {answer.question?.options
                        ?.find((o: string) => o.startsWith(answer.question?.correctOption || ''))
                        ?.substring(3) || '-'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className='space-y-3'>
                  <div className='rounded-xl bg-slate-100 p-4 dark:bg-slate-800'>
                    <span className='mb-1 block text-[10px] font-bold tracking-tighter text-slate-400 uppercase'>
                      Jawaban Essay Anda
                    </span>
                    <p className='text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-300'>
                      {answer.answerText}
                    </p>
                  </div>
                  {answer.score === null && (
                    <div className='flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-xs font-semibold text-amber-600 dark:bg-amber-900/20'>
                      <Clock className='h-4 w-4' />
                      <span>Menunggu penilaian dosen</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {!result.isGraded && (
            <div className='bg-slate-50/50 p-12 text-center dark:bg-slate-900/50'>
              <AlertCircle className='mx-auto mb-4 h-10 w-10 text-amber-500' />
              <h3 className='text-lg font-bold text-slate-800 dark:text-slate-200'>
                Masih Menunggu Penilaian Akhir
              </h3>
              <p className='mx-auto mt-2 max-w-sm text-sm text-slate-500'>
                Dosen belum selesai memberikan nilai pada soal essay Anda. Skor akhir mungkin akan
                berubah setelah penilaian selesai.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className='flex flex-col justify-center gap-4 pt-6 sm:flex-row'>
        <Button asChild variant='outline' size='lg' className='h-14 rounded-xl px-8'>
          <Link href='/dashboard/students/quizzes'>
            <Home className='mr-2 h-5 w-5' />
            Kembali ke Dashboard
          </Link>
        </Button>
        <Button size='lg' className='bg-primary h-14 rounded-xl px-8'>
          <Link
            href={`/dashboard/students/quizzes/${result.quizId}/take`}
            className='flex items-center'
          >
            <RotateCcw className='mr-2 h-5 w-5' />
            Kerjakan Ulang
          </Link>
        </Button>
      </div>
    </div>
  );
}
