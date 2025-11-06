'use client';

import { useState, useEffect } from 'react';
import type { QuestionSet } from '@/types/practice';

export function useQuestionBank(url: string) {
  const [data, setData] = useState<QuestionSet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let retries = 0;
    const maxRetries = 3;

    async function fetchData() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch');
        const json = await response.json();
        setData(json);
        setError(null);
      } catch (err) {
        if (retries < maxRetries) {
          retries++;
          setTimeout(fetchData, 1000 * retries);
        } else {
          setError('Failed to load questions');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}

