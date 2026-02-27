import { useState, useCallback } from 'react';

export function useQueryStats() {
  const [queryCount, setQueryCount] = useState(0);
  const [sessionStart] = useState(new Date());

  const incrementQuery = useCallback(() => {
    setQueryCount(prev => prev + 1);
  }, []);

  const sessionDuration = () => {
    const diff = Date.now() - sessionStart.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  return { queryCount, incrementQuery, sessionStart, sessionDuration };
}
