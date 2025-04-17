// app/index.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { 
  registerForPushNotifications, 
  setupNotificationListeners, 
  checkAndRequestNotificationPermissions, 
  getLastNotificationResponse,
  sendTestNotification
} from './Notifications';

export default function HomeScreen() {
  const router = useRouter();
  const [pushToken, setPushToken] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | null>(null);
  
  useEffect(() => {
    // Check if app was opened from a notification
    const checkLastNotification = async () => {
      const lastNotification = await getLastNotificationResponse();
      if (lastNotification) {
        const data = lastNotification.notification.request.content.data;
        console.log('App opened from notification:', data);
        
        // Handle navigation based on notification data
        if (data.screen) {
          router.push(data.screen);
        }
      }
    };
    
    checkLastNotification();
  }, []);
  
  useEffect(() => {
    // Create a unique ID for this user
    const generateUserId = () => {
      return `user_${Math.random().toString(36).substring(2, 10)}`;
    };
    
    const userId = generateUserId();
    
    // Check notification permissions first
    const checkPermissions = async () => {
      const hasPermission = await checkAndRequestNotificationPermissions();
      setPermissionStatus(hasPermission ? 'granted' : 'denied');
      
      if (hasPermission) {
        setupNotifications(userId);
      } else {
        console.log('Notification permissions not granted');
      }
    };
    
    // Register for notifications
    const setupNotifications = async (userId: string) => {
      try {
        // Get token and register with userId
        const token = await registerForPushNotifications(userId);
        setPushToken(token);
        
        if (!token) {
          console.log('Failed to get push token');
          return;
        }
        
        // Set up notification listeners
        const unsubscribe = setupNotificationListeners(
          // When notification received in foreground
          (notification: any) => {
            console.log('Notification received in foreground:', notification);
            // You could show an in-app alert or custom UI here
          },
          // When user taps on notification
          (response: { notification: { request: { content: { data: any; }; }; }; }) => {
            const data = response.notification.request.content.data;
            console.log('User tapped notification:', data);
            
            // Handle navigation based on notification data
            if (data.screen) {
              router.push(data.screen);
            }
          }
        );
        
        // Clean up listeners on unmount
        return unsubscribe;
      } catch (error) {
        console.error('Error setting up notifications:', error);
        Alert.alert(
          'Notification Error',
          'There was a problem setting up notifications. Please try again later.'
        );
      }
    };
    
    checkPermissions();
  }, []);
  
  const handleContinue = () => {
    // Navigate to language selection screen
    router.push('/language-selection');
  };
  
  const goToAdmin = () => {
    // Navigate to notification admin screen
    router.push('/AdminNotifications');
  };

  const handleTestNotification = async () => {
    try {
      await sendTestNotification();
      Alert.alert('Success', 'Test notification sent!');
    } catch (error) {
      console.error('Error sending test notification:', error);
      Alert.alert('Error', 'Failed to send test notification');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>ROJGAR</Text>
          <Text style={styles.taglineText}>Har Haat Kam</Text>
        </View>
        
        {permissionStatus === 'denied' && (
          <TouchableOpacity 
            style={styles.permissionButton}
            onPress={checkAndRequestNotificationPermissions}
          >
            <Text style={styles.permissionButtonText}>
              Enable Notifications
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={styles.testNotificationButton}
          onPress={handleTestNotification}
        >
          <Text style={styles.testNotificationText}>
            Send Test Notification
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.adminButton}
          onPress={goToAdmin}
        >
          <Text style={styles.adminButtonText}>Notification Admin</Text>
        </TouchableOpacity>
      
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6C5CE7',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 2,
  },
  taglineText: {
    fontSize: 18,
    color: 'white',
    marginTop: 8,
  },
  permissionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 14,
  },
  testNotificationButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
  },
  testNotificationText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomContainer: {
    padding: 20,
    gap: 10,
  },
  adminButton: {
    backgroundColor: '#FFD166',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  adminButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  continueButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#6C5CE7',
    fontSize: 18,
    fontWeight: '500',
  },
});