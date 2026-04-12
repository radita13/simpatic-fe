'use client';

import { useState, useCallback, useEffect } from 'react';
import { QuizService } from '@/services/students/quiz.service';
import { getAuthToken } from '@/app/actions/authCookies';
import { toast } from 'sonner';
import { QuizAttempt } from '@/types/quiz';

export function useQuizResult(attemptId: string) {
  const [token, setToken] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<QuizAttempt | null>(null);

  const fetchResult = useCallback(async (activeToken?: string) => {
    const tokenToUse = activeToken || token || await getAuthToken();
    if (!tokenToUse || !attemptId) {
      if (!attemptId) setLoading(false);
      return;
    }
    
    if (!token && tokenToUse) setToken(tokenToUse);

    setLoading(true);
    const res = await QuizService.getQuizResult(tokenToUse, attemptId);
    if (res.success) {
      setResult(res.data);
    } else {
      toast.error(res.message);
    }
    setLoading(false);
  }, [token, attemptId]);

  useEffect(() => {
    let isMounted = true;
    
    const init = async () => {
      const activeToken = await getAuthToken();
      if (isMounted && activeToken) {
        fetchResult(activeToken);
      } else if (isMounted) {
        setLoading(false);
      }
    };

    init();
    
    return () => { isMounted = false; };
  }, [fetchResult]);

  return {
    loading,
    result,
    refresh: fetchResult
  };
}
