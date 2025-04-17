import * as React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export default function PersonalDetailsScreen() {
  const router = useRouter();
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [gender, setGender] = React.useState<'male' | 'female' | null>(null);
  const [qualification, setQualification] = React.useState<string | null>(null);
  const [englishLevel, setEnglishLevel] = React.useState<string | null>(null);

  const handleContinue = () => {
    // In a real app, you might want to validate the form fields here
    router.push('/job-category');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Personal Details</Text>
        </View>
        
        <View style={styles.formContainer}>
          <Text style={styles.label}>Gender</Text>
          <TextInput
            style={styles.input}
            placeholder="First Name"
            value={firstName}
            onChangeText={setFirstName}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            value={lastName}
            onChangeText={setLastName}
          />
          
          <Text style={styles.label}>Gender</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                gender === 'male' && styles.optionButtonSelected
              ]}
              onPress={() => setGender('male')}
            >
              <Text 
                style={[
                  styles.optionText,
                  gender === 'male' && styles.optionTextSelected
                ]}
              >
                Male
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                gender === 'female' && styles.optionButtonSelected
              ]}
              onPress={() => setGender('female')}
            >
              <Text 
                style={[
                  styles.optionText,
                  gender === 'female' && styles.optionTextSelected
                ]}
              >
                Female
              </Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.label}>Qualification</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                qualification === 'below10th' && styles.optionButtonSelected
              ]}
              onPress={() => setQualification('below10th')}
            >
              <Text 
                style={[
                  styles.optionText,
                  qualification === 'below10th' && styles.optionTextSelected
                ]}
              >
                Below 10th
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                qualification === '10thPass' && styles.optionButtonSelected
              ]}
              onPress={() => setQualification('10thPass')}
            >
              <Text 
                style={[
                  styles.optionText,
                  qualification === '10thPass' && styles.optionTextSelected
                ]}
              >
                10th Pass
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                qualification === '12thPass' && styles.optionButtonSelected
              ]}
              onPress={() => setQualification('12thPass')}
            >
              <Text 
                style={[
                  styles.optionText,
                  qualification === '12thPass' && styles.optionTextSelected
                ]}
              >
                12th Pass & Above
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                qualification === 'graduate' && styles.optionButtonSelected
              ]}
              onPress={() => setQualification('graduate')}
            >
              <Text 
                style={[
                  styles.optionText,
                  qualification === 'graduate' && styles.optionTextSelected
                ]}
              >
                Graduate & Above
              </Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.label}>Can you speak English?</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                englishLevel === 'no' && styles.optionButtonSelected
              ]}
              onPress={() => setEnglishLevel('no')}
            >
              <Text 
                style={[
                  styles.optionText,
                  englishLevel === 'no' && styles.optionTextSelected
                ]}
              >
                No
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                englishLevel === 'little' && styles.optionButtonSelected
              ]}
              onPress={() => setEnglishLevel('little')}
            >
              <Text 
                style={[
                  styles.optionText,
                  englishLevel === 'little' && styles.optionTextSelected
                ]}
              >
                Little
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                englishLevel === 'good' && styles.optionButtonSelected
              ]}
              onPress={() => setEnglishLevel('good')}
            >
              <Text 
                style={[
                  styles.optionText,
                  englishLevel === 'good' && styles.optionTextSelected
                ]}
              >
                Good
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton, 
                englishLevel === 'fluent' && styles.optionButtonSelected
              ]}
              onPress={() => setEnglishLevel('fluent')}
            >
              <Text 
                style={[
                  styles.optionText,
                  englishLevel === 'fluent' && styles.optionTextSelected
                ]}
              >
                Fluent
              </Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.label}>Upload Resume</Text>
          <TouchableOpacity style={styles.uploadContainer}>
            <MaterialIcons name="cloud-upload" size={36} color="#6C5CE7" />
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <TouchableOpacity 
        style={styles.continueButton}
        onPress={handleContinue}
      >
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  formContainer: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginTop: 15,
    marginBottom: 10,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  optionButton: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    borderColor: '#6C5CE7',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  optionTextSelected: {
    color: '#6C5CE7',
    fontWeight: '500',
  },
  uploadContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    borderStyle: 'dashed',
  },
  continueButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    margin: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
});