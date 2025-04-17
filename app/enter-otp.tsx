import * as React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function EnterOTPScreen() {
  const router = useRouter();
  // Preset OTP to 1234 as requested
  const [otp, setOtp] = React.useState(['1', '2', '3', '4']);
  const inputRefs = React.useRef<Array<TextInput | null>>([]);

  // Function to handle OTP verification
  const handleVerify = () => {
    // Since OTP is preset to 1234, we'll just navigate to the success screen
    router.push('/success-screen');
  };

  // Function to handle "Resend OTP" action
  const handleResendOtp = () => {
    // In a real app, you would implement OTP resend logic here
    console.log('Resending OTP...');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialIcons name="chat" size={60} color="#6C5CE7" />
        </View>
        
        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.subtitle}>We will send you a Confirmation Code</Text>
        
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <View key={index} style={styles.otpInputBox}>
              <Text style={styles.otpDigit}>{digit}</Text>
            </View>
          ))}
        </View>
        
        <TouchableOpacity onPress={handleResendOtp}>
          <Text style={styles.resendText}>
            Don't receive the OTP? <Text style={styles.resendLink}>RESEND OTP</Text>
          </Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleVerify}
      >
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>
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
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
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
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 30,
  },
  otpInputBox: {
    width: 55,
    height: 55,
    borderWidth: 1,
    borderColor: '#6C5CE7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  otpDigit: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  resendText: {
    fontSize: 14,
    color: '#666',
  },
  resendLink: {
    color: '#6C5CE7',
    fontWeight: 'bold',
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
});