// src/components/CommentFeed.tsx

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/theme';

export interface Comment {
  id: string;
  text: string;
  vote: 'left' | 'right';
  timestamp: Date;
}

interface CommentFeedProps {
  comments: Comment[];
  onSubmit: (text: string) => void;
  hasCommented: boolean;
}

export default function CommentFeed({
  comments,
  onSubmit,
  hasCommented,
}: CommentFeedProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim() && text.length <= 140) {
      onSubmit(text.trim());
      setText('');
    }
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.comment}>
      <Text style={styles.commentText}>"{item.text}"</Text>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No reflections yet.</Text>
      <Text style={styles.emptySubtext}>Be the first to share.</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
      />

      {!hasCommented && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="What landed?"
            placeholderTextColor={colors.textDisabled}
            value={text}
            onChangeText={setText}
            maxLength={140}
            multiline
          />
          <TouchableOpacity
            style={[styles.submit, !text.trim() && styles.submitDisabled]}
            onPress={handleSubmit}
            disabled={!text.trim()}
          >
            <Text style={styles.submitText}>↑</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  comment: {
    marginBottom: spacing.md,
  },
  commentText: {
    color: colors.textSecondary,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: typography.body.fontSize,
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    color: colors.textDisabled,
    fontSize: typography.caption.fontSize,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.body.fontSize,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    maxHeight: 100,
  },
  submit: {
    marginLeft: spacing.sm,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitDisabled: {
    backgroundColor: colors.borderLight,
  },
  submitText: {
    color: colors.background,
    fontSize: 20,
    fontWeight: '600',
  },
});
