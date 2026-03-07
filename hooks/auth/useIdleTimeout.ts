'use client';

import { useEffect, useRef, useCallback } from 'react';

interface UseIdleTimeoutOptions {
  onIdle: () => void;
  idleTime: number;
}

export function useIdleTimeout({ onIdle, idleTime }: UseIdleTimeoutOptions) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      onIdle();
    }, idleTime);
  }, [onIdle, idleTime]);

  useEffect(() => {
    // Start the timer initially
    handleTimer();

    // Events that reset the timer
    const events = [
      'mousemove',
      'keydown',
      'wheel',
      'mousedown',
      'touchstart',
      'touchmove',
    ];

    const resetTimer = () => handleTimer();

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [handleTimer]);
}
