// app/components/FloatingBubble.tsx
import { useEffect } from 'react';
import { Platform, DeviceEventEmitter, Alert } from 'react-native';
import { useRouter } from 'expo-router';

// Importing the library (will only work on Android)
let FloatingBubbleModule: any = null;

// Only import on Android platform
if (Platform.OS === 'android') {
  try {
    FloatingBubbleModule = require('react-native-floating-bubble');
  } catch (error) {
    console.error('Failed to import react-native-floating-bubble:', error);
  }
}

interface FloatingBubbleProps {
  onPress?: () => void;
  onRemove?: () => void;
  initialPositionX?: number; 
  initialPositionY?: number;
  autoInitialize?: boolean;
}

export const FloatingBubble = ({
  onPress,
  onRemove,
  initialPositionX = 10,
  initialPositionY = 10,
  autoInitialize = true
}: FloatingBubbleProps) => {
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS !== 'android') {
      console.log('FloatingBubble is only supported on Android');
      return;
    }

    if (!FloatingBubbleModule) {
      console.error('Failed to load FloatingBubbleModule');
      return;
    }

    // Request permission and initialize
    const setupBubble = async () => {
      try {
        // Request draw over other apps permission
        const hasPermission = await FloatingBubbleModule.requestPermission();
        
        if (!hasPermission) {
          Alert.alert(
            'Permission Required',
            'This feature needs "Draw Over Other Apps" permission to work properly.',
            [
              { text: 'Cancel', style: 'cancel' },
              { 
                text: 'Request Again', 
                onPress: setupBubble 
              }
            ]
          );
          return;
        }

        // Initialize the bubble manager
        await FloatingBubbleModule.initialize();
        console.log('Floating bubble initialized');

        // Show the bubble at initial position
        if (autoInitialize) {
          await FloatingBubbleModule.showFloatingBubble(initialPositionX, initialPositionY);
          console.log('Floating bubble shown');
        }
      } catch (error) {
        console.error('Error setting up floating bubble:', error);
      }
    };

    // Set up event listeners
    const pressListener = DeviceEventEmitter.addListener('floating-bubble-press', (e) => {
      console.log('Bubble pressed', e);
      if (onPress) {
        onPress();
      }
    });

    const removeListener = DeviceEventEmitter.addListener('floating-bubble-remove', (e) => {
      console.log('Bubble removed', e);
      if (onRemove) {
        onRemove();
      }
    });

    // Initialize on mount
    if (autoInitialize) {
      setupBubble();
    }

    // Clean up on unmount
    return () => {
      // Remove event listeners
      pressListener.remove();
      removeListener.remove();
      
      // Hide the bubble if it's showing
      if (FloatingBubbleModule) {
        FloatingBubbleModule.hideFloatingBubble()
          .then(() => console.log('Floating bubble hidden on unmount'))
          .catch((error: any) => console.error('Error hiding floating bubble:', error));
      }
    };
  }, [onPress, onRemove, initialPositionX, initialPositionY, autoInitialize]);

  // Utility functions to expose
  const showBubble = async (x = initialPositionX, y = initialPositionY) => {
    if (Platform.OS !== 'android' || !FloatingBubbleModule) return false;
    
    try {
      await FloatingBubbleModule.showFloatingBubble(x, y);
      return true;
    } catch (error) {
      console.error('Error showing floating bubble:', error);
      return false;
    }
  };

  const hideBubble = async () => {
    if (Platform.OS !== 'android' || !FloatingBubbleModule) return false;
    
    try {
      await FloatingBubbleModule.hideFloatingBubble();
      return true;
    } catch (error) {
      console.error('Error hiding floating bubble:', error);
      return false;
    }
  };

  // This component doesn't render anything
  return null;
};

// Export utility functions
export const showFloatingBubble = async (x = 10, y = 10) => {
  if (Platform.OS !== 'android' || !FloatingBubbleModule) return false;
  
  try {
    await FloatingBubbleModule.showFloatingBubble(x, y);
    return true;
  } catch (error) {
    console.error('Error showing floating bubble:', error);
    return false;
  }
};

export const hideFloatingBubble = async () => {
  if (Platform.OS !== 'android' || !FloatingBubbleModule) return false;
  
  try {
    await FloatingBubbleModule.hideFloatingBubble();
    return true;
  } catch (error) {
    console.error('Error hiding floating bubble:', error);
    return false;
  }
};

export const requestBubblePermission = async () => {
  if (Platform.OS !== 'android' || !FloatingBubbleModule) return false;
  
  try {
    return await FloatingBubbleModule.requestPermission();
  } catch (error) {
    console.error('Error requesting bubble permission:', error);
    return false;
  }
};