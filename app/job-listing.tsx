"use client"

import * as React from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, ScrollView, FlatList } from "react-native"
import { useRouter } from "expo-router"
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons"
import { useJobs } from "../context/JobContext"

export default function JobListingScreen() {
  const router = useRouter()
  const { jobs } = useJobs()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCategories, setSelectedCategories] = React.useState(["delivery", "driver", "officeboy"])

  const toggleCategory = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    } else {
      setSelectedCategories([...selectedCategories, categoryId])
    }
  }

  const openFilter = () => {
    router.push("/filter")
  }

  const goToJobDetails = (jobId: string) => {
    router.push({ pathname: "/job-details/[id]", params: { id: jobId } })
  }

  const renderJobItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.jobCard} onPress={() => goToJobDetails(item.id)}>
      <View style={styles.jobCardHeader}>
        <View>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <View style={styles.companyRow}>
            <Text style={styles.companyName}>{item.company}</Text>
            <View style={[styles.companyDot, { backgroundColor: item.companyColor }]} />
          </View>
        </View>
        <View style={styles.jobLocation}>
          <MaterialIcons name="location-on" size={18} color="#666" />
        </View>
      </View>

      <Text style={styles.jobSalary}>₹ {item.salary}</Text>

      <View style={styles.jobLocationRow}>
        <MaterialIcons name="location-on" size={14} color="#999" />
        <Text style={styles.jobLocationText}>{item.location}</Text>
      </View>

      <TouchableOpacity style={styles.favoriteButton}>
        <MaterialIcons name="favorite-border" size={20} color="#999" />
      </TouchableOpacity>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.jobListingHeader}>
        <View style={styles.locationSelector}>
          <MaterialIcons name="location-on" size={20} color="white" />
          <Text style={styles.locationText}>Hadapsar Depot, Pune</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="white" />
        </View>

        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <MaterialIcons name="favorite-border" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <MaterialIcons name="notifications-none" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchFilterContainer}>
        <View style={styles.searchInputRow}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchInput}>
              <TextInput placeholder="Ex: Driver" value={searchQuery} onChangeText={setSearchQuery} />
            </Text>
            <MaterialIcons name="search" size={20} color="#666" />
          </View>

          <TouchableOpacity style={styles.filterButton} onPress={openFilter}>
            <MaterialIcons name="filter-list" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.selectedCategories}>
          <Text style={styles.selectedCategoryLabel}>Selected job category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[styles.categoryPill, selectedCategories.includes("delivery") && styles.categoryPillSelected]}
              onPress={() => toggleCategory("delivery")}
            >
              <MaterialCommunityIcons name="bicycle" size={16} color="#6C5CE7" />
              <Text style={styles.categoryPillText}>Delivery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.categoryPill, selectedCategories.includes("driver") && styles.categoryPillSelected]}
              onPress={() => toggleCategory("driver")}
            >
              <MaterialCommunityIcons name="car" size={16} color="#6C5CE7" />
              <Text style={styles.categoryPillText}>Driver</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.categoryPill, selectedCategories.includes("officeboy") && styles.categoryPillSelected]}
              onPress={() => toggleCategory("officeboy")}
            >
              <MaterialCommunityIcons name="briefcase" size={16} color="#6C5CE7" />
              <Text style={styles.categoryPillText}>Office Boy</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.matchingJobsHeader}>
          <Text style={styles.matchingJobsTitle}>Matching Jobs</Text>
        </View>
      </View>

      <FlatList
        data={jobs}
        renderItem={renderJobItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.jobListContainer}
      />

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/")}>
          <MaterialIcons name="home" size={24} color="#6C5CE7" />
          <Text style={[styles.tabText, styles.tabTextActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/my-jobs")}>
          <MaterialIcons name="work" size={24} color="#999" />
          <Text style={styles.tabText}>My jobs</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  jobListingHeader: {
    backgroundColor: "#6C5CE7",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  locationSelector: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    color: "white",
    fontSize: 16,
    marginHorizontal: 5,
  },
  headerIcons: {
    flexDirection: "row",
  },
  headerIcon: {
    marginLeft: 15,
  },
  searchFilterContainer: {
    padding: 15,
  },
  searchInputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchInputContainer: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    padding: 10,
    fontSize: 16,
  },
  filterButton: {
    width: 40,
    height: 40,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedCategories: {
    marginTop: 15,
  },
  selectedCategoryLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  categoryPillSelected: {
    borderColor: "#6C5CE7",
    backgroundColor: "rgba(108, 92, 231, 0.05)",
  },
  categoryPillText: {
    marginLeft: 5,
    fontSize: 14,
    color: "#333",
  },
  matchingJobsHeader: {
    marginTop: 15,
    paddingVertical: 10,
  },
  matchingJobsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  jobListContainer: {
    padding: 15,
    paddingBottom: 80, // Extra space for tab bar
  },
  jobCard: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  jobCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  companyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  companyName: {
    fontSize: 14,
    color: "#666",
  },
  companyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 5,
  },
  jobLocation: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  jobSalary: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6C5CE7",
    marginBottom: 8,
  },
  jobLocationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  jobLocationText: {
    fontSize: 12,
    color: "#999",
    marginLeft: 5,
  },
  favoriteButton: {
    position: "absolute",
    bottom: 15,
    right: 15,
  },
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  tabTextActive: {
    color: "#6C5CE7",
  },
})
