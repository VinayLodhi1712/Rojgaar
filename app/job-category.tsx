import * as React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Image
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

// Job categories with their respective icons
const jobCategories = [
  { id: 'delivery', name: 'Delivery', icon: 'bicycle' },
  { id: 'driver', name: 'Driver', icon: 'car' },
  { id: 'officeboy', name: 'Office Boy', icon: 'briefcase' },
  { id: 'construction', name: 'Construction', icon: 'hammer' },
  { id: 'teacher', name: 'Teacher/Trainer', icon: 'book-education' },
  { id: 'househelp', name: 'House Help', icon: 'home' },
  { id: 'hotel', name: 'Hotel', icon: 'food-fork-drink' },
  { id: 'security', name: 'Security', icon: 'shield-account' },
  { id: 'teacher2', name: 'Teacher/Trainer', icon: 'book-education' },
  { id: 'househelp2', name: 'House Help', icon: 'home' },
];

export default function SelectJobCategoryScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const handleContinue = () => {
    if (selectedCategory) {
      // In a real app, you would save the selected category
      router.push('/experience');
    } else {
      // Show an error or alert that a category must be selected
      alert('Please select a job category');
    }
  };

  // Get the appropriate icon component for each job category
  const getIconComponent = (iconName: string, size: number) => {
    switch (iconName) {
      case 'bicycle':
        return <MaterialCommunityIcons name="bicycle" size={size} color="#6C5CE7" />;
      case 'car':
        return <MaterialCommunityIcons name="car" size={size} color="#6C5CE7" />;
      case 'briefcase':
        return <MaterialCommunityIcons name="briefcase" size={size} color="#6C5CE7" />;
      case 'hammer':
        return <MaterialCommunityIcons name="hammer" size={size} color="#6C5CE7" />;
      case 'book-education':
        return <MaterialCommunityIcons name="book-open-page-variant" size={size} color="#6C5CE7" />;
      case 'home':
        return <MaterialCommunityIcons name="home" size={size} color="#6C5CE7" />;
      case 'food-fork-drink':
        return <MaterialCommunityIcons name="food-fork-drink" size={size} color="#6C5CE7" />;
      case 'shield-account':
        return <MaterialCommunityIcons name="shield-account" size={size} color="#6C5CE7" />;
      default:
        return <MaterialCommunityIcons name="help-circle" size={size} color="#6C5CE7" />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Your job category</Text>
      </View>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Ex. Driver"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        </View>
      </View>
      
      <ScrollView contentContainerStyle={styles.categoriesContainer}>
        <View style={styles.categoriesGrid}>
          {jobCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                selectedCategory === category.id && styles.categoryCardSelected
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <View style={styles.categoryIconContainer}>
                {getIconComponent(category.icon, 28)}
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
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
  header: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  searchContainer: {
    padding: 15,
  },
  searchInputContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    padding: 10,
    fontSize: 16,
  },
  searchIcon: {
    padding: 5,
  },
  categoriesContainer: {
    padding: 15,
    paddingBottom: 90, // Add extra padding at the bottom for the button
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%', // Just under half the container width
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  categoryCardSelected: {
    borderColor: '#6C5CE7',
    backgroundColor: 'rgba(108, 92, 231, 0.05)',
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 15,
    margin: 15,
    borderRadius: 8,
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
});