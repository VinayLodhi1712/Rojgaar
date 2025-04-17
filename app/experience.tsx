import * as React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function ExperienceScreen() {
  const router = useRouter();
  const [selectedExperience, setSelectedExperience] = React.useState<string | null>(null);
  
  const experienceOptions = [
    { id: 'fresher', label: 'Fresher' },
    { id: '1year', label: '1 year+' },
    { id: '2year', label: '2 year+' },
    { id: '3year', label: '3 year+' },
    { id: '4year', label: '4 year+' },
    { id: '5year', label: '5 year+' },
  ];

  const handleSearch = () => {
    if (selectedExperience) {
      router.push('/job-listing');
    } else {
      alert('Please select your experience level');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.experienceContent}>
        <TouchableOpacity 
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        
        <View style={styles.centerContent}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="bicycle" size={32} color="#6C5CE7" />
          </View>
          
          <Text style={styles.experienceTitle}>
            How many years experience do you have in Delivery?
          </Text>
          
          <View style={styles.experienceOptionsGrid}>
            {experienceOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.experienceOption,
                  selectedExperience === option.id && styles.experienceOptionSelected
                ]}
                onPress={() => setSelectedExperience(option.id)}
              >
                <Text style={[
                  styles.experienceOptionText,
                  selectedExperience === option.id && styles.experienceOptionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={handleSearch}
          >
            <Text style={styles.searchButtonText}>Search Job</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  experienceContent: {
    flex: 1,
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconCircle: {
    width: 70,
    height: 70,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  experienceTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  experienceOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30,
  },
  experienceOption: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  experienceOptionSelected: {
    borderColor: '#6C5CE7',
    backgroundColor: 'rgba(108, 92, 231, 0.05)',
  },
  experienceOptionText: {
    fontSize: 16,
    color: '#333',
  },
  experienceOptionTextSelected: {
    color: '#6C5CE7',
    fontWeight: '500',
  },
  searchButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});