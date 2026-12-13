import * as React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

// Define available languages
const languages = [
  { id: 'en', name: 'English' },
  { id: 'hi', name: 'हिन्दी' },
  { id: 'mr', name: 'मराठी' },
  { id: 'gu', name: 'ગુજરાતી' },
  { id: 'bn', name: 'বাংলা' },
  { id: 'ta', name: 'தமிழ்' },
  { id: 'ml', name: 'മലയാളം' },
  { id: 'kn', name: 'ಕನ್ನಡ' },
];

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = React.useState('en');

  const handleLanguageSelect = (langId: string) => {
    setSelectedLanguage(langId);
  };

  const handleContinue = () => {
    // Navigate to next screen
    console.log('Selected language:', selectedLanguage);
     router.push('/job-search');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Select your language</Text>
        <Text style={styles.subtitle}>अपनी भाषा चुनिए</Text>
        
        <View style={styles.languageGrid}>
          {languages.map((language) => (
            <TouchableOpacity
              key={language.id}
              style={[
                styles.languageItem,
                selectedLanguage === language.id && styles.selectedLanguageItem
              ]}
              onPress={() => handleLanguageSelect(language.id)}
            >
              <Text 
                style={[
                  styles.languageText,
                  selectedLanguage === language.id && styles.selectedLanguageText
                ]}
              >
                {language.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 8,
    marginBottom: 40,
    textAlign: 'center',
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
  languageItem: {
    width: '45%',
    padding: 15,
    margin: '2%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedLanguageItem: {
    borderColor: '#6C5CE7',
    backgroundColor: '#f0edff',
  },
  languageText: {
    fontSize: 18,
    color: '#333',
  },
  selectedLanguageText: {
    color: '#6C5CE7',
    fontWeight: 'bold',
  },
  bottomContainer: {
    padding: 20,
  },
  continueButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
});