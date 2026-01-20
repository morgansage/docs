// src/components/SwipeCard.tsx

import React from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Koan } from '../data/koans';
import { colors, typography } from '../styles/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface SwipeCardProps {
  koan: Koan;
  onSwipe: (direction: 'left' | 'right') => void;
}

export default function SwipeCard({ koan, onSwipe }: SwipeCardProps) {
  const translateX = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 'right' : 'left';
        translateX.value = withSpring(
          event.translationX > 0 ? SCREEN_WIDTH : -SCREEN_WIDTH,
          { damping: 20 },
          () => runOnJS(onSwipe)(direction)
        );
      } else {
        translateX.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      {
        rotate: `${interpolate(
          translateX.value,
          [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
          [-15, 0, 15],
          Extrapolation.CLAMP
        )}deg`,
      },
    ],
  }));

  const leftOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    ),
  }));

  const rightOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    ),
  }));

  return (
    <View style={styles.container}>
      {/* Left hint */}
      <Animated.View style={[styles.hint, styles.leftHint, leftOpacity]}>
        <Text style={styles.hintText}>{koan.left}</Text>
      </Animated.View>

      {/* Right hint */}
      <Animated.View style={[styles.hint, styles.rightHint, rightOpacity]}>
        <Text style={styles.hintText}>{koan.right}</Text>
      </Animated.View>

      {/* Card */}
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.card, cardStyle]}>
          <Text style={styles.question}>{koan.question}</Text>
        </Animated.View>
      </GestureDetector>

      {/* Bottom labels */}
      <View style={styles.labels}>
        <Text style={styles.label}>← {koan.left}</Text>
        <Text style={styles.label}>{koan.right} →</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  card: {
    width: SCREEN_WIDTH - 40,
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  question: {
    color: colors.textPrimary,
    fontSize: typography.question.fontSize,
    fontWeight: typography.question.fontWeight,
    textAlign: 'center',
    lineHeight: typography.question.lineHeight,
  },
  hint: {
    position: 'absolute',
    top: '40%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 2,
    borderRadius: 8,
  },
  leftHint: {
    left: 20,
    borderColor: colors.textPrimary,
  },
  rightHint: {
    right: 20,
    borderColor: colors.textPrimary,
  },
  hintText: {
    color: colors.textPrimary,
    fontSize: typography.hint.fontSize,
    fontWeight: typography.hint.fontWeight,
  },
  labels: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.label.fontSize,
  },
});
