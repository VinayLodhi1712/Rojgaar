// app/Notifications.tsx
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Configure how notifications appear when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// Check and request notification permissions
export async function checkAndRequestNotificationPermissions() {
  console.log('Checking notification permissions');
  
  if (Platform.OS === 'web') {
    console.log('Web platform does not support push notifications in the same way');
    return false;
  }

  // Check if physical device (notifications don't work properly in simulators)
  if (!Device.isDevice) {
    console.log('Must use physical device for push notifications');
    return false;
  }

  // Check existing permissions
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  console.log('Existing permission status:', existingStatus);
  
  let finalStatus = existingStatus;
  
  // If not determined, ask user for permission
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  
  console.log('Current notification permission status:', finalStatus);
  return finalStatus === 'granted';
}

// Set up notification channel for Android
export async function setupNotificationChannel() {
  console.log('Setting up Android notification channel');
  
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#6C5CE7',
    });
    console.log('Android notification channel set up successfully');
  }
}

// Register for push notifications
export async function registerForPushNotifications(userId: string) {
  console.log(`Starting push notification registration for user: ${userId}`);
  
  try {
    // Set up notification channel for Android
    await setupNotificationChannel();
    
    // Check permissions
    const hasPermission = await checkAndRequestNotificationPermissions();
    console.log('Existing permission status:', hasPermission ? 'granted' : 'denied');
    
    if (!hasPermission) {
      console.log('No notification permission granted');
      return null;
    }
    
    // For local notifications only (no push notifications)
    // Store the user ID for later use
    await AsyncStorage.setItem('notificationUserId', userId);
    
    // Return a simulated token for testing
    const deviceId = await AsyncStorage.getItem('deviceId') || 
                     `${Device.deviceName || 'device'}-${Math.random().toString(36).substring(2, 10)}`;
    await AsyncStorage.setItem('deviceId', deviceId);
    
    const simulatedToken = `LocalToken-${deviceId}`;
    console.log('Using local notification token:', simulatedToken);
    
    return simulatedToken;
  } catch (error) {
    console.error('Error in notification setup:', error);
    return null;
  }
}

// Set up notification listeners
export function setupNotificationListeners(onReceive: { (notification: any): void; (event: Notifications.Notification): void; }, onResponse: { (response: { notification: { request: { content: { data: any; }; }; }; }): void; (event: Notifications.NotificationResponse): void; }) {
  // When a notification is received while the app is in the foreground
  const receivedSubscription = Notifications.addNotificationReceivedListener(onReceive);
  
  // When a user taps on a notification (works in foreground, background, or killed states)
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(onResponse);
  
  // Return function to unsubscribe from both listeners
  return () => {
    receivedSubscription.remove();
    responseSubscription.remove();
  };
}

// Get the last notification response (if app was opened via notification)
export async function getLastNotificationResponse() {
  const response = await Notifications.getLastNotificationResponseAsync();
  console.log('Last notification response:', response);
  return response;
}

// Send a local test notification
export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Test Notification',
      body: 'This is a test notification from your app!',
      data: { screen: '/job-listing' },
    },
    trigger: { seconds: 1 },
  });
}

// Get all notification tokens (simulated for local testing)
export async function getAllNotificationTokens() {
  try {
    // This is a simulated implementation for local testing
    return [
      {
        id: 'user_123456',
        pushToken: 'LocalToken-Device1',
        platform: 'ios',
        updatedAt: new Date()
      },
      {
        id: 'user_789012',
        pushToken: 'LocalToken-Device2',
        platform: 'android',
        updatedAt: new Date()
      }
    ];
  } catch (error) {
    console.error('Error fetching notification tokens:', error);
    return [];
  }
}

// Send push notification (simulated for local testing)
export async function sendPushNotificationViaExpo(tokens: string | any[], title: string, body: string, data = {}) {
  console.log(`Sending notification to ${tokens.length} devices`);
  console.log('Title:', title);
  console.log('Body:', body);
  console.log('Data:', data);
  
  // For local testing, just show a local notification
  await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: body,
      data: data,
    },
    trigger: { seconds: 1 },
  });
  
  return { status: 'success' };
}

// Default export to fix the warning
export default {
  checkAndRequestNotificationPermissions,
  setupNotificationChannel,
  registerForPushNotifications,
  setupNotificationListeners,
  getLastNotificationResponse,
  sendTestNotification,
  getAllNotificationTokens,
  sendPushNotificationViaExpo
};