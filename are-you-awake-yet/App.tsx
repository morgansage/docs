// App.tsx

import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';
import KoanScreen from './src/screens/KoanScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import {
  scheduleNotifications,
  requestNotificationPermissions,
} from './src/hooks/useNotifications';
import { initializeFirebase } from './src/services/firebase';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export type RootStackParamList = {
  Koan: { koanId?: string };
  Results: { koanId: string; userVote: 'left' | 'right' };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  useEffect(() => {
    const setup = async () => {
      // Initialize Firebase
      initializeFirebase();

      // Request notification permissions and schedule notifications
      const permissionGranted = await requestNotificationPermissions();
      if (permissionGranted) {
        await scheduleNotifications();
      }
    };

    setup();

    // Handle notification tap - navigate to the specific koan
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const koanId = response.notification.request.content.data?.koanId as
          | string
          | undefined;
        // The koanId will be passed via deep linking/initial route params
        // Navigation is handled automatically by the initial route
        if (koanId) {
          console.log('Notification tapped for koan:', koanId);
        }
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#000' },
            animation: 'fade',
          }}
        >
          <Stack.Screen
            name="Koan"
            component={KoanScreen}
            initialParams={{ koanId: undefined }}
          />
          <Stack.Screen name="Results" component={ResultsScreen} />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
