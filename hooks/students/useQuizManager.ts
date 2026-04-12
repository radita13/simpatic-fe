'use client';

import { useState, useCallback, useEffect } from 'react';
import { OfferingService } from '@/services/students/offering.service';
import { QuizService } from '@/services/students/quiz.service';
import { getAuthToken } from '@/app/actions/authCookies';
import { toast } from 'sonner';
import { QuizListItem } from '@/types/quiz';
import { CourseOffering } from '@/types/course';

export function useQuizManager() {
  const [token, setToken] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [offerings, setOfferings] = useState<{ id: string; courseOfferingId: string; courseOffering: CourseOffering }[]>([]);
  const [selectedOffering, setSelectedOffering] = useState<{ courseOfferingId: string; courseOffering: CourseOffering } | null>(null);
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);

  // 1. Fetch token and active offerings on mount
  const fetchOfferings = useCallback(async () => {
    setLoading(true);
    try {
      // Get token from HTTP-only cookie via server action
      const activeToken = await getAuthToken();
      
      if (!activeToken) {
        setLoading(false);
        return;
      }
      
      setToken(activeToken);
      const res = await OfferingService.getActiveOfferings(activeToken);
      
      if (res.success) {
        setOfferings(res.data);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.error('fetchOfferings error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOfferings();
  }, [fetchOfferings]);

  // 2. Fetch quizzes when an offering is selected
  const selectOffering = useCallback(async (offering: { courseOfferingId: string; courseOffering: CourseOffering }) => {
    setSelectedOffering(offering);
    
    // Use the stored token or fetch fresh if needed
    const currentToken = token || await getAuthToken();
    if (!currentToken) return;

    setLoading(true);
    const res = await QuizService.getAvailableQuizzes(currentToken, offering.courseOfferingId);
    if (res.success) {
      setQuizzes(res.data.items);
    } else {
      toast.error(res.message);
      setQuizzes([]);
    }
    setLoading(false);
  }, [token]);

  const clearSelection = () => {
    setSelectedOffering(null);
    setQuizzes([]);
  };

  return {
    loading,
    offerings,
    selectedOffering,
    quizzes,
    selectOffering,
    clearSelection,
    refreshQuizzes: () => selectedOffering && selectOffering(selectedOffering),
  };
}
