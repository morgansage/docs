// src/components/SwipeHint.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { colors, typography } from '../styles/theme';

interface SwipeHintProps {
  leftLabel: string;
  rightLabel: string;
  visible?: boolean;
}

export default function SwipeHint({
  leftLabel,
  rightLabel,
  visible = true,
}: SwipeHintProps) {
  const leftArrowStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withRepeat(
          withSequence(
            withTiming(-5, { duration: 500 }),
            withTiming(0, { duration: 500 })
          ),
          -1,
          true
        ),
      },
    ],
  }));

  const rightArrowStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withDelay(
          250,
          withRepeat(
            withSequence(
              withTiming(5, { duration: 500 }),
              withTiming(0, { duration: 500 })
            ),
            -1,
            true
          )
        ),
      },
    ],
  }));

  if (!visible) return null;

  return (
    <View style={styles.container}>
      <View style={styles.hintContainer}>
        <Animated.Text style={[styles.arrow, leftArrowStyle]}>←</Animated.Text>
        <Text style={styles.label}>{leftLabel}</Text>
      </View>
      <View style={styles.hintContainer}>
        <Text style={styles.label}>{rightLabel}</Text>
        <Animated.Text style={[styles.arrow, rightArrowStyle]}>→</Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrow: {
    color: colors.textMuted,
    fontSize: typography.label.fontSize,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.label.fontSize,
  },
});
