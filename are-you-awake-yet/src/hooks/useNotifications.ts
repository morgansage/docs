// src/hooks/useNotifications.ts

import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { koans } from '../data/koans';

export interface NotificationSettings {
  frequency: number;
  quietStart: number;
  quietEnd: number;
}

const DEFAULT_SETTINGS: NotificationSettings = {
  frequency: 1,
  quietStart: 21,
  quietEnd: 7,
};

export const getSettings = async (): Promise<NotificationSettings> => {
  const stored = await AsyncStorage.getItem('settings');
  return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
};

export const saveSettings = async (
  settings: NotificationSettings
): Promise<void> => {
  await AsyncStorage.setItem('settings', JSON.stringify(settings));
};

export const scheduleNotifications = async (): Promise<void> => {
  // Cancel all existing notifications
  await Notifications.cancelAllScheduledNotificationsAsync();

  const settings = await getSettings();

  // Schedule for next 14 days
  for (let day = 0; day < 14; day++) {
    const times = generateRandomTimes(settings);

    for (const time of times) {
      const triggerDate = new Date();
      triggerDate.setDate(triggerDate.getDate() + day);
      triggerDate.setHours(time.hour, time.minute, 0, 0);

      // Skip if trigger date is in the past
      if (triggerDate <= new Date()) continue;

      const koan = koans[Math.floor(Math.random() * koans.length)];

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '',
          body: koan.question,
          data: { koanId: koan.id },
          sound: 'default',
        },
        trigger: triggerDate,
      });
    }
  }
};

const generateRandomTimes = (
  settings: NotificationSettings
): { hour: number; minute: number }[] => {
  const times: { hour: number; minute: number }[] = [];
  const validHours = getValidHours(settings.quietStart, settings.quietEnd);

  for (let i = 0; i < settings.frequency; i++) {
    const hour = validHours[Math.floor(Math.random() * validHours.length)];
    const minute = Math.floor(Math.random() * 60);
    times.push({ hour, minute });
  }

  return times;
};

const getValidHours = (quietStart: number, quietEnd: number): number[] => {
  const hours: number[] = [];
  for (let h = 0; h < 24; h++) {
    if (quietStart > quietEnd) {
      // Quiet hours span midnight (e.g., 21:00 - 7:00)
      if (h >= quietEnd && h < quietStart) hours.push(h);
    } else {
      // Normal case (e.g., 0:00 - 7:00)
      if (h < quietStart || h >= quietEnd) hours.push(h);
    }
  }
  return hours;
};

export const requestNotificationPermissions =
  async (): Promise<boolean> => {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  };
