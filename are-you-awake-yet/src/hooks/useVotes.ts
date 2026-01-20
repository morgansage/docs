// src/hooks/useVotes.ts

import { useState, useCallback } from 'react';
import {
  recordVote,
  getKoanResults,
  KoanResults,
} from '../services/firebase';
import { getDeviceId } from '../utils/device';

interface UseVotesResult {
  results: KoanResults | null;
  loading: boolean;
  error: Error | null;
  submitVote: (koanId: string, vote: 'left' | 'right') => Promise<void>;
  fetchResults: (koanId: string) => Promise<void>;
}

export const useVotes = (): UseVotesResult => {
  const [results, setResults] = useState<KoanResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const submitVote = useCallback(
    async (koanId: string, vote: 'left' | 'right') => {
      try {
        setLoading(true);
        setError(null);

        const deviceId = await getDeviceId();
        await recordVote(koanId, vote, deviceId);

        // Fetch updated results after voting
        const updatedResults = await getKoanResults(koanId);
        setResults(updatedResults);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error('Failed to submit vote')
        );
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchResults = useCallback(async (koanId: string) => {
    try {
      setLoading(true);
      setError(null);

      const koanResults = await getKoanResults(koanId);
      setResults(koanResults);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch results')
      );
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    results,
    loading,
    error,
    submitVote,
    fetchResults,
  };
};
