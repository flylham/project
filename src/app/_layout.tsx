// 1.1 IMPORT SECTION
import React, { useEffect, useRef } from 'react';
import { Stack, useRouter } from 'expo-router';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// 1.2 CONFIGURE FOREGROUND BEHAVIOR (MANDATORY)
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  // 2.1 CODELAB 3: ROUTE TO MISSION SCREEN
  function routeToMissionScreen(data: Notifications.NotificationContent['data']) {
    const screen = data?.screen;

    if (typeof screen === 'string' && screen.trim() !== '') {
      router.push(screen as any);
    } else {
      router.push('/');
    }
  }

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // 2.2 COLD START HANDLER
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        const data = response.notification.request.content.data;
        console.log('Cold start payload:', data);

        routeToMissionScreen(data);
      }
    });

    // 2.3 FOREGROUND LISTENER
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log('Foreground notification:', notification.request.content);
      });

    // 2.4 RESPONSE LISTENER
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;
        console.log('Notification tapped with data payload:', data);

        routeToMissionScreen(data);
      });

    // 2.5 CLEANUP SUBSCRIPTIONS
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, [router]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#09090b' },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="explore" />
      <Stack.Screen name="local" />
    </Stack>
  );
}
