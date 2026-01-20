// src/screens/ResultsScreen.tsx

import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableWithoutFeedback,
  BackHandler,
  ActivityIndicator,
} from 'react-native';
import { useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import Animated, { FadeIn } from 'react-native-reanimated';
import RatioBar from '../components/RatioBar';
import CommentFeed, { Comment } from '../components/CommentFeed';
import { getKoanById, Koan } from '../data/koans';
import {
  getKoanResults,
  getComments,
  addComment,
  KoanResults,
} from '../services/firebase';
import { getDeviceId } from '../utils/device';
import { colors, typography, spacing } from '../styles/theme';

type RootStackParamList = {
  Koan: { koanId?: string };
  Results: { koanId: string; userVote: 'left' | 'right' };
  Settings: undefined;
};

type ResultsScreenRouteProp = RouteProp<RootStackParamList, 'Results'>;

export default function ResultsScreen() {
  const route = useRoute<ResultsScreenRouteProp>();
  const { koanId, userVote } = route.params;

  const [koan, setKoan] = useState<Koan | undefined>(undefined);
  const [results, setResults] = useState<KoanResults>({
    leftCount: 0,
    rightCount: 0,
  });
  const [comments, setComments] = useState<Comment[]>([]);
  const [hasCommented, setHasCommented] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setKoan(getKoanById(koanId));
    loadData();
  }, [koanId]);

  // Handle hardware back button on Android
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [])
  );

  const loadData = async () => {
    try {
      setLoading(true);
      const [koanResults, koanComments] = await Promise.all([
        getKoanResults(koanId),
        getComments(koanId),
      ]);
      setResults(koanResults);
      setComments(koanComments);
    } catch (error) {
      console.error('Error loading results:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComment = async (text: string) => {
    try {
      const deviceId = await getDeviceId();
      await addComment(koanId, text, userVote, deviceId);
      setHasCommented(true);
      // Reload comments after adding
      const updatedComments = await getComments(koanId);
      setComments(updatedComments);
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleClose = () => {
    BackHandler.exitApp();
  };

  if (!koan) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.textPrimary} size="small" />
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={handleClose}>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(500)} style={styles.content}>
          <Text style={styles.question}>{koan.question}</Text>

          <View style={styles.ratioContainer}>
            {loading ? (
              <ActivityIndicator color={colors.textPrimary} size="small" />
            ) : (
              <RatioBar
                leftCount={results.leftCount}
                rightCount={results.rightCount}
                leftLabel={koan.left}
                rightLabel={koan.right}
                userVote={userVote}
              />
            )}
          </View>

          <View style={styles.commentsContainer}>
            <CommentFeed
              comments={comments}
              onSubmit={handleComment}
              hasCommented={hasCommented}
            />
          </View>
        </Animated.View>

        <Text style={styles.tapHint}>tap anywhere to close</Text>
      </View>
    </TouchableWithoutFeedback>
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
  content: {
    flex: 1,
    paddingTop: 80,
  },
  question: {
    color: colors.textPrimary,
    fontSize: typography.questionSmall.fontSize,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
    lineHeight: typography.questionSmall.lineHeight,
  },
  ratioContainer: {
    marginBottom: spacing.xl,
    minHeight: 60,
    justifyContent: 'center',
  },
  commentsContainer: {
    flex: 1,
  },
  tapHint: {
    color: colors.textSubtle,
    fontSize: typography.caption.fontSize,
    textAlign: 'center',
    paddingBottom: spacing.xxl,
  },
});
