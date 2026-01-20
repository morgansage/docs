// src/hooks/useKoan.ts

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Koan, getKoanById, getRandomKoan, koans } from '../data/koans';
import { getDeviceId } from '../utils/device';
import { hasVotedOnKoan } from '../services/firebase';

interface UseKoanResult {
  koan: Koan | null;
  loading: boolean;
  error: Error | null;
  refreshKoan: () => Promise<void>;
}

export const useKoan = (koanIdFromParams?: string): UseKoanResult => {
  const [koan, setKoan] = useState<Koan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadKoan = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // If a specific koan ID is provided, use it
      if (koanIdFromParams) {
        const selectedKoan = getKoanById(koanIdFromParams);
        if (selectedKoan) {
          setKoan(selectedKoan);
          return;
        }
      }

      // Otherwise, get a random unvoted koan
      const deviceId = await getDeviceId();
      const unvotedKoan = await getUnvotedKoan(deviceId);
      setKoan(unvotedKoan);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load koan'));
      // Fallback to random koan on error
      setKoan(getRandomKoan());
    } finally {
      setLoading(false);
    }
  }, [koanIdFromParams]);

  useEffect(() => {
    loadKoan();
  }, [loadKoan]);

  return {
    koan,
    loading,
    error,
    refreshKoan: loadKoan,
  };
};

const getUnvotedKoan = async (deviceId: string): Promise<Koan> => {
  // Shuffle koans to randomize selection
  const shuffledKoans = [...koans].sort(() => Math.random() - 0.5);

  // Try to find an unvoted koan
  for (const koan of shuffledKoans) {
    try {
      const voted = await hasVotedOnKoan(koan.id, deviceId);
      if (!voted) {
        return koan;
      }
    } catch {
      // If Firebase check fails, just return this koan
      return koan;
    }
  }

  // If all koans have been voted on, return a random one
  return getRandomKoan();
};

// Track which koan was shown today
export const getTodaysKoanId = async (): Promise<string | null> => {
  const today = new Date().toDateString();
  const stored = await AsyncStorage.getItem('todaysKoan');

  if (stored) {
    const { date, koanId } = JSON.parse(stored);
    if (date === today) {
      return koanId;
    }
  }

  return null;
};

export const setTodaysKoanId = async (koanId: string): Promise<void> => {
  const today = new Date().toDateString();
  await AsyncStorage.setItem(
    'todaysKoan',
    JSON.stringify({ date: today, koanId })
  );
};
