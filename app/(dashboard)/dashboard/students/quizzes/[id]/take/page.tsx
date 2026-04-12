'use client';

import React, { useEffect, useState } from 'react';
import QuizTakeSession from '@/components/dashboard/students/quizzes/QuizTakeSession';
import { useParams, useRouter } from 'next/navigation';
import { QuizService } from '@/services/students/quiz.service';
import { getAuthToken } from '@/app/actions/authCookies';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { Quiz } from '@/types/quiz';

export default function QuizTakePage() {
  const params = useParams();
  const quizId = params?.id as string;
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      // Get token if not already available
      const activeToken = token || await getAuthToken();
      if (!activeToken || !quizId) return;
      
      if (!token) setToken(activeToken);
      
      const res = await QuizService.getQuizById(activeToken, quizId);
      if (res.success) {
        setQuiz(res.data);
      } else {
        toast.error(res.message);
        router.push('/dashboard/students/quizzes');
      }
      setLoading(false);
    };

    fetchQuiz();
  }, [token, quizId, router]);

  return (
    <div className='container w-full space-y-8'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-black tracking-tight text-slate-900 dark:text-white'>
          {loading ? <Skeleton className="h-8 w-64" /> : quiz?.title}
        </h1>
        <p className='text-sm text-slate-500'>
          {loading ? <Skeleton className="h-4 w-48" /> : (quiz?.type ? `Tipe: ${quiz.type.replace('_', ' ')}` : '')}
        </p>
      </div>

      {loading ? (
        <div className='space-y-6'>
          <Skeleton className='h-8 w-full' />
          <Skeleton className='h-[400px] w-full rounded-2xl' />
        </div>
      ) : quiz ? (
        <QuizTakeSession quiz={quiz} />
      ) : null}
    </div>
  );
}
