// src/screens/SettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  getSettings,
  saveSettings,
  scheduleNotifications,
  NotificationSettings,
} from '../hooks/useNotifications';
import { colors, typography, spacing, borderRadius } from '../styles/theme';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [frequency, setFrequency] = useState(1);
  const [quietStart, setQuietStart] = useState(21);
  const [quietEnd, setQuietEnd] = useState(7);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await getSettings();
      setFrequency(settings.frequency);
      setQuietStart(settings.quietStart);
      setQuietEnd(settings.quietEnd);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const settings: NotificationSettings = {
        frequency,
        quietStart,
        quietEnd,
      };
      await saveSettings(settings);
      await scheduleNotifications();
      navigation.goBack();
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>×</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Koans per day</Text>
        <View style={styles.options}>
          {[1, 2, 3].map((n) => (
            <TouchableOpacity
              key={n}
              style={[styles.option, frequency === n && styles.optionSelected]}
              onPress={() => setFrequency(n)}
            >
              <Text
                style={[
                  styles.optionText,
                  frequency === n && styles.optionTextSelected,
                ]}
              >
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Quiet hours</Text>
        <Text style={styles.quietHours}>
          {quietStart}:00 – {quietEnd}:00
        </Text>
        <Text style={styles.hint}>No notifications during these hours</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>About</Text>
        <Text style={styles.aboutText}>
          One question. Once a day.{'\n'}
          Neither answer is correct.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.done, saving && styles.doneDisabled]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.doneText}>{saving ? 'Saving...' : 'Done'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  closeButtonText: {
    color: colors.textPrimary,
    fontSize: 32,
    fontWeight: '300',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.xxl,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.labelSmall.fontSize,
    textTransform: typography.labelSmall.textTransform,
    letterSpacing: typography.labelSmall.letterSpacing,
    marginBottom: spacing.sm,
  },
  options: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  option: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: colors.textPrimary,
    backgroundColor: colors.textPrimary,
  },
  optionText: {
    color: colors.textMuted,
    fontSize: 20,
  },
  optionTextSelected: {
    color: colors.background,
  },
  quietHours: {
    color: colors.textPrimary,
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  hint: {
    color: colors.textDisabled,
    fontSize: typography.labelSmall.fontSize,
  },
  aboutText: {
    color: colors.textMuted,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
  },
  done: {
    position: 'absolute',
    bottom: 50,
    left: spacing.xl,
    right: spacing.xl,
    backgroundColor: colors.textPrimary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  doneDisabled: {
    backgroundColor: colors.borderLight,
  },
  doneText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '600',
  },
});
