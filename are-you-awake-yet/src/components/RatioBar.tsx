// src/components/RatioBar.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { colors, typography } from '../styles/theme';

interface RatioBarProps {
  leftCount: number;
  rightCount: number;
  leftLabel: string;
  rightLabel: string;
  userVote: 'left' | 'right';
}

export default function RatioBar({
  leftCount,
  rightCount,
  leftLabel,
  rightLabel,
  userVote,
}: RatioBarProps) {
  const total = leftCount + rightCount || 1;
  const leftPercent = Math.round((leftCount / total) * 100);
  const rightPercent = 100 - leftPercent;

  const leftBarStyle = useAnimatedStyle(() => ({
    width: withTiming(`${leftPercent}%`, { duration: 800 }),
  }));

  const rightBarStyle = useAnimatedStyle(() => ({
    width: withTiming(`${rightPercent}%`, { duration: 800 }),
  }));

  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <Text
          style={[styles.label, userVote === 'left' && styles.userVoteLabel]}
        >
          {leftLabel} {leftPercent}%
        </Text>
        <Text
          style={[styles.label, userVote === 'right' && styles.userVoteLabel]}
        >
          {rightPercent}% {rightLabel}
        </Text>
      </View>

      <View style={styles.barContainer}>
        <Animated.View style={[styles.bar, styles.leftBar, leftBarStyle]} />
        <Animated.View style={[styles.bar, styles.rightBar, rightBarStyle]} />
      </View>

      <Text style={styles.totalVotes}>{total.toLocaleString()} responses</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 20,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.label.fontSize,
  },
  userVoteLabel: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  barContainer: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.borderLight,
  },
  bar: {
    height: '100%',
  },
  leftBar: {
    backgroundColor: colors.textPrimary,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
  },
  rightBar: {
    backgroundColor: colors.textMuted,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  totalVotes: {
    color: colors.textDisabled,
    fontSize: typography.caption.fontSize,
    textAlign: 'center',
    marginTop: 8,
  },
});
