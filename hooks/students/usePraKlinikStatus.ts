'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
  getPraKlinikStatus, 
  PraKlinikStatus as StatusType 
} from '@/services/students/praklinik.service';

export function usePraKlinikStatus(token: string, academicPeriodId: string) {
  const [status, setStatus] = useState<StatusType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatus = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getPraKlinikStatus(token, academicPeriodId);
      if (res.success) {
        setStatus(res.data || null);
      } else {
        setError(res.message);
      }
    } catch {
      setError('Terjadi kesalahan saat memuat data');
    } finally {
      setIsLoading(false);
    }
  }, [token, academicPeriodId]);

  useEffect(() => {
    if (academicPeriodId && token) {
      fetchStatus();
    }
  }, [academicPeriodId, token, fetchStatus]);

  return {
    status,
    error,
    isLoading,
    refresh: fetchStatus,
  };
}
