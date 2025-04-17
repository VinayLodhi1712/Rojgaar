import * as React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function EnableLocationScreen() {
  const router = useRouter();

  const handleAllowLocation = () => {
    // In a real app, you would request location permissions here
    // For now, we'll just navigate to the next screen
    router.push('/enter-mobile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../assets/images/location-icon.png')} 
          style={styles.icon}
          // If you don't have the image, you can use this placeholder instead:
          // defaultSource={require('../assets/placeholder.png')}
        />
        
        <Text style={styles.title}>Enable Location</Text>
        <Text style={styles.subtitle}>You will see job near your location</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleAllowLocation}
      >
        <Text style={styles.buttonText}>Allow</Text>
      </TouchableOpacity>

      <Text style={styles.stepIndicator}>Enable Location</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  icon: {
    width: 150,
    height: 150,
    marginBottom: 30,
    // If you don't have the image, you can use a placeholder style:
    // backgroundColor: '#ddd',
    // borderRadius: 75,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  stepIndicator: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    marginBottom: 10,
  }
});