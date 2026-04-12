'use client';

import { useState, useCallback, useEffect } from 'react';
import { QuizService } from '@/services/students/quiz.service';
import { getAuthToken } from '@/app/actions/authCookies';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { QuizAttempt } from '@/types/quiz';

export function useQuizSession(quizId: string) {
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Start or Resume Attempt
  const initializeSession = useCallback(async (activeToken?: string) => {
    const tokenToUse = activeToken || token || await getAuthToken();
    if (!tokenToUse || !quizId) return;
    
    if (!token && tokenToUse) setToken(tokenToUse);
    
    setLoading(true);
    const res = await QuizService.startQuiz(tokenToUse, quizId);
    if (res.success) {
      setAttempt(res.data);
    } else {
      toast.error(res.message);
      router.push('/dashboard/students/quizzes');
    }
    setLoading(false);
  }, [token, quizId, router]);

  useEffect(() => {
    let isMounted = true;
    
    const init = async () => {
      const activeToken = await getAuthToken();
      if (isMounted && activeToken) {
        initializeSession(activeToken);
      } else if (isMounted) {
        setLoading(false);
      }
    };

    init();
    
    return () => { isMounted = false; };
  }, [initializeSession]);

  // 2. Submit Answers
  const submitQuiz = async (answersMap: Record<string, { selectedOption?: string; answerText?: string }>) => {
    // Get token if not already available
    const activeToken = token || await getAuthToken();
    if (!activeToken || !attempt?.id) return;

    setIsSubmitting(true);
    
    // Format answers for API
    const formattedAnswers = Object.entries(answersMap).map(([questionId, values]) => ({
      questionId,
      ...values
    }));

    const res = await QuizService.submitQuiz(activeToken, attempt.id, formattedAnswers);
    
    if (res.success) {
      toast.success('Kuis berhasil dikirim');
      router.push(`/dashboard/students/quizzes/${attempt.id}/result`);
    } else {
      toast.error(res.message);
    }
    
    setIsSubmitting(false);
  };

  return {
    loading,
    attempt,
    isSubmitting,
    submitQuiz
  };
}
