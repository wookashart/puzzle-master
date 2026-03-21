import { useState, useEffect, useCallback } from 'react';

export function useStopwatch(initialSeconds: number = 0, isRunning: boolean = true) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    // Sync initial state if it changes
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning]);

  const reset = useCallback((newInitialSeconds = 0) => {
    setSeconds(newInitialSeconds);
  }, []);

  const format = useCallback((secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }, []);

  return {
    seconds,
    formatted: format(seconds),
    reset,
  };
}
