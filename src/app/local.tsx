import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as Notifications from 'expo-notifications';

import {
  startMissionWithReminder,
  completeMissionAndCancelAlert,
} from '../code2';

// 1.0 NOTIFICATION HANDLER CONFIG
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function LocalScreen() {
  const [notificationId, setNotificationId] = useState<string | null>(null);

  // CODELAB 1: INSTANT NOTIFICATION
  async function sendInstantNotification() {
    const permission = await Notifications.requestPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Izin notifikasi belum diberikan');
      return;
    }

    const result = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Local Notification',
        body: 'Ini adalah notifikasi instan!',
        sound: true,
        data: {
    screen: '/explore',
  },
      },
      trigger: null,
    });

    setNotificationId(result);
  }

  // CODELAB 1: DELAYED NOTIFICATION
  async function sendDelayedNotification() {
    const permission = await Notifications.requestPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Izin notifikasi belum diberikan');
      return;
    }

    const result = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Delayed Notification',
        body: 'Notifikasi muncul setelah 5 detik!',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
      },
    });

    setNotificationId(result);
  }

  // CODELAB 2: START MISSION
  async function handleStartMission() {
    const permission = await Notifications.requestPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Izin notifikasi belum diberikan');
      return;
    }

    await startMissionWithReminder();
    Alert.alert('Berhasil', 'Reminder berhasil dijadwalkan.');
  }

  // CODELAB 2: COMPLETE MISSION
  async function handleCompleteMission() {
    await completeMissionAndCancelAlert();
    Alert.alert('Mission Accomplished', 'Reminder berhasil dibatalkan jika masih aktif.');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Local Notification</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={sendInstantNotification}
      >
        <Text style={styles.buttonText}>Instant Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={sendDelayedNotification}
      >
        <Text style={styles.buttonText}>
          Delayed Notification (5 Seconds)
        </Text>
      </TouchableOpacity>

      <Text style={styles.info}>
        Notification ID: {notificationId ?? 'Belum ada'}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.subtitle}>Codelab 2: Cancel Notification</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleStartMission}
      >
        <Text style={styles.buttonText}>Start Mission</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={handleCompleteMission}
      >
        <Text style={styles.buttonText}>Complete Mission & Cancel Alert</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  cancelButton: {
    backgroundColor: '#dc2626',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  info: {
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    width: '100%',
    marginVertical: 20,
  },
});
