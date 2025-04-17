"use client"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from "react-native"
import { useRouter } from "expo-router"
import { Bell, Briefcase, User, MapPin } from "react-native-feather";

export default function DashboardScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ROJGAR</Text>
        <TouchableOpacity onPress={() => console.log("Notifications")}>
          <Bell stroke="#333" width={24} height={24} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to Rojgar</Text>
          <Text style={styles.subtitleText}>Find your perfect job opportunity</Text>
        </View>

        <View style={styles.searchBar}>
          <MapPin stroke="#6C5CE7" width={20} height={20} />
          <Text style={styles.searchText}>Search for jobs near you</Text>
        </View>

        <Text style={styles.sectionTitle}>Job Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.categoryIcon}>
              <Briefcase stroke="#fff" width={24} height={24} />
            </View>
            <Text style={styles.categoryTitle}>Construction</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard}>
            <View style={[styles.categoryIcon, { backgroundColor: "#FF6B6B" }]}>
              <Briefcase stroke="#fff" width={24} height={24} />
            </View>
            <Text style={styles.categoryTitle}>Farming</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard}>
            <View style={[styles.categoryIcon, { backgroundColor: "#4ECDC4" }]}>
              <Briefcase stroke="#fff" width={24} height={24} />
            </View>
            <Text style={styles.categoryTitle}>Factory</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard}>
            <View style={[styles.categoryIcon, { backgroundColor: "#FFD166" }]}>
              <Briefcase stroke="#fff" width={24} height={24} />
            </View>
            <Text style={styles.categoryTitle}>Delivery</Text>
          </TouchableOpacity>
        </ScrollView>

        <Text style={styles.sectionTitle}>Recent Jobs</Text>
        <View style={styles.jobsList}>
          <TouchableOpacity style={styles.jobCard}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>Construction Worker</Text>
              <Text style={styles.jobSalary}>₹500/day</Text>
            </View>
            <Text style={styles.jobCompany}>ABC Construction</Text>
            <Text style={styles.jobLocation}>Mumbai, Maharashtra</Text>
            <View style={styles.jobFooter}>
              <Text style={styles.jobType}>Full-time</Text>
              <Text style={styles.jobPosted}>Posted 2 days ago</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.jobCard}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>Farm Helper</Text>
              <Text style={styles.jobSalary}>₹450/day</Text>
            </View>
            <Text style={styles.jobCompany}>Green Farms</Text>
            <Text style={styles.jobLocation}>Pune, Maharashtra</Text>
            <View style={styles.jobFooter}>
              <Text style={styles.jobType}>Seasonal</Text>
              <Text style={styles.jobPosted}>Posted today</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem}>
          <Briefcase stroke="#6C5CE7" width={24} height={24} />
          <Text style={[styles.navText, styles.navActive]}>Jobs</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <User stroke="#999" width={24} height={24} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6C5CE7",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  welcomeSection: {
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitleText: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchText: {
    marginLeft: 8,
    color: "#999",
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  categoryCard: {
    alignItems: "center",
    marginRight: 16,
    width: 100,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6C5CE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 14,
    textAlign: "center",
  },
  jobsList: {
    marginBottom: 16,
  },
  jobCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  jobSalary: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6C5CE7",
  },
  jobCompany: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  jobLocation: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  jobFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  jobType: {
    fontSize: 12,
    color: "#6C5CE7",
    backgroundColor: "#f0edff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  jobPosted: {
    fontSize: 12,
    color: "#999",
  },
  navbar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    padding: 8,
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: "#999",
  },
  navActive: {
    color: "#6C5CE7",
    fontWeight: "500",
  },
})
