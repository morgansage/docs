// src/screens/KoanScreen.tsx

import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SwipeCard from '../components/SwipeCard';
import { getKoanById, getRandomKoan, Koan } from '../data/koans';
import { recordVote } from '../services/firebase';
import { getDeviceId } from '../utils/device';
import { triggerSwipeHaptic } from '../utils/haptics';
import { colors } from '../styles/theme';

type RootStackParamList = {
  Koan: { koanId?: string };
  Results: { koanId: string; userVote: 'left' | 'right' };
  Settings: undefined;
};

type KoanScreenRouteProp = RouteProp<RootStackParamList, 'Koan'>;
type KoanScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Koan'
>;

export default function KoanScreen() {
  const navigation = useNavigation<KoanScreenNavigationProp>();
  const route = useRoute<KoanScreenRouteProp>();
  const [koan, setKoan] = useState<Koan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadKoan = async () => {
      try {
        const koanId = route.params?.koanId;
        const selectedKoan = koanId ? getKoanById(koanId) : getRandomKoan();
        setKoan(selectedKoan || getRandomKoan());
      } catch (error) {
        console.error('Error loading koan:', error);
        setKoan(getRandomKoan());
      } finally {
        setLoading(false);
      }
    };

    loadKoan();
  }, [route.params?.koanId]);

  const handleSwipe = async (direction: 'left' | 'right') => {
    triggerSwipeHaptic();

    if (koan) {
      try {
        const deviceId = await getDeviceId();
        await recordVote(koan.id, direction, deviceId);
      } catch (error) {
        console.error('Error recording vote:', error);
        // Continue to results even if vote recording fails
      }

      navigation.replace('Results', {
        koanId: koan.id,
        userVote: direction,
      });
    }
  };

  if (loading || !koan) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.textPrimary} size="small" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SwipeCard koan={koan} onSwipe={handleSwipe} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
