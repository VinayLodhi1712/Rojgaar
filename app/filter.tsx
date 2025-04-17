import * as React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function FilterScreen() {
  const router = useRouter();
  const [workPolicy, setWorkPolicy] = React.useState('any');
  const [qualification, setQualification] = React.useState('');
  const [salaryRange, setSalaryRange] = React.useState('');
  const [experience, setExperience] = React.useState('');
  
  const handleReset = () => {
    setWorkPolicy('any');
    setQualification('');
    setSalaryRange('');
    setExperience('');
  };
  
  const handleApply = () => {
    // Apply filters and go back to job listing
    router.back();
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.filterHeader}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.filterTitle}>Filter</Text>
      </View>
      
      <ScrollView style={styles.filterContent}>
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Workplace policy</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, workPolicy === 'any' && styles.optionPillSelected]}
              onPress={() => setWorkPolicy('any')}
            >
              <Text style={styles.optionPillText}>Any</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, workPolicy === 'remote' && styles.optionPillSelected]}
              onPress={() => setWorkPolicy('remote')}
            >
              <Text style={styles.optionPillText}>Remote</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, workPolicy === 'onsite' && styles.optionPillSelected]}
              onPress={() => setWorkPolicy('onsite')}
            >
              <Text style={styles.optionPillText}>Onsite</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, workPolicy === 'night-shift' && styles.optionPillSelected]}
              onPress={() => setWorkPolicy('night-shift')}
            >
              <Text style={styles.optionPillText}>Night-shift</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Qualification</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, qualification === 'below10th' && styles.optionPillSelected]}
              onPress={() => setQualification('below10th')}
            >
              <Text style={styles.optionPillText}>Below 10th</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, qualification === '10thPass' && styles.optionPillSelected]}
              onPress={() => setQualification('10thPass')}
            >
              <Text style={styles.optionPillText}>10th Pass</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, qualification === '12thPass' && styles.optionPillSelected]}
              onPress={() => setQualification('12thPass')}
            >
              <Text style={styles.optionPillText}>12th Pass & Above</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, qualification === 'graduate' && styles.optionPillSelected]}
              onPress={() => setQualification('graduate')}
            >
              <Text style={styles.optionPillText}>Graduate & Above</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Monthly Salary</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, salaryRange === 'upto5000' && styles.optionPillSelected]}
              onPress={() => setSalaryRange('upto5000')}
            >
              <Text style={styles.optionPillText}>Upto 5,000</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, salaryRange === '5000-10000' && styles.optionPillSelected]}
              onPress={() => setSalaryRange('5000-10000')}
            >
              <Text style={styles.optionPillText}>5,000-10,000</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, salaryRange === '10000-20000' && styles.optionPillSelected]}
              onPress={() => setSalaryRange('10000-20000')}
            >
              <Text style={styles.optionPillText}>10,000-20,000</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, salaryRange === '20000-30000' && styles.optionPillSelected]}
              onPress={() => setSalaryRange('20000-30000')}
            >
              <Text style={styles.optionPillText}>20,000-30,000</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Experience</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, experience === 'fresher' && styles.optionPillSelected]}
              onPress={() => setExperience('fresher')}
            >
              <Text style={styles.optionPillText}>Fresher</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, experience === '1year' && styles.optionPillSelected]}
              onPress={() => setExperience('1year')}
            >
              <Text style={styles.optionPillText}>1 year+</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionPill, experience === '2year' && styles.optionPillSelected]}
              onPress={() => setExperience('2year')}
            >
              <Text style={styles.optionPillText}>2 year+</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.optionPill, experience === '3year' && styles.optionPillSelected]}
              onPress={() => setExperience('3year')}
            >
              <Text style={styles.optionPillText}>3 year+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.filterActions}>
        <TouchableOpacity 
          style={styles.resetButton}
          onPress={handleReset}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.applyButton}
          onPress={handleApply}
        >
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 15,
  },
  filterContent: {
    padding: 15,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  optionPill: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 5,
  },
  optionPillSelected: {
    borderColor: '#6C5CE7',
    backgroundColor: 'rgba(108, 92, 231, 0.05)',
  },
  optionPillText: {
    fontSize: 14,
    color: '#333',
  },
  filterActions: {
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: 'white',
  },
  resetButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: 'white',
    marginRight: 10,
  },
  resetButtonText: {
    fontSize: 16,
    color: '#333',
  },
  applyButton: {
    flex: 1,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#6C5CE7',
  },
  applyButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
});