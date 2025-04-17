import * as React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import Checkbox from 'expo-checkbox';

export default function EnterMobileScreen() {
  const router = useRouter();
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [isChecked, setIsChecked] = React.useState(false);

  const handleGetOTP = () => {
    if (mobileNumber.length >= 10) {
      router.push('/enter-otp');
    } else {
      // You could show an error message here in a real app
      alert('Please enter a valid mobile number');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../assets/images/mobile-icon.jpg')} 
          style={styles.icon}
          // If you don't have the image, you can use this placeholder instead:
          // defaultSource={require('../assets/placeholder.png')}
        />
        
        <Text style={styles.title}>Enter Your Mobile No</Text>
        <Text style={styles.subtitle}>We will send you a Confirmation Code</Text>
        
        <TextInput
          style={styles.input}
          value={mobileNumber}
          onChangeText={setMobileNumber}
          placeholder="9876543210"
          keyboardType="phone-pad"
          maxLength={10}
        />
        
        <View style={styles.checkboxContainer}>
          <Checkbox
            value={isChecked}
            onValueChange={setIsChecked}
            color={isChecked ? '#6C5CE7' : undefined}
            style={styles.checkbox}
          />
          <Text style={styles.checkboxLabel}>Get job notification on your WhatsApp</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleGetOTP}
      >
        <Text style={styles.buttonText}>Get OTP</Text>
      </TouchableOpacity>
      
      <Text style={styles.stepIndicator}>Enter Mobile No</Text>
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
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: 'white',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    marginRight: 10,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#666',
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