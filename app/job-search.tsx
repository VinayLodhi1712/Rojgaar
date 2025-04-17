"use client"

import * as React from "react"
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, TextInput } from "react-native"
import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useJobs } from "../context/JobContext"

export default function JobSearchScreen() {
  const router = useRouter()
  const { jobs, saveJob } = useJobs()
  const [searchQuery, setSearchQuery] = React.useState("")

  // Filter jobs based on search query
  const filteredJobs = React.useMemo(() => {
    if (!searchQuery) return jobs
    const lowerCaseQuery = searchQuery.toLowerCase()
    return jobs.filter(
      (job) => job.title.toLowerCase().includes(lowerCaseQuery) || job.company.toLowerCase().includes(lowerCaseQuery),
    )
  }, [jobs, searchQuery])

  const handleSaveJob = (id: string, event: any) => {
    event.stopPropagation()
    saveJob(id)
  }

  const goToJobDetails = (jobId: string) => {
    router.push({ pathname: "/job-details/[id]", params: { id: jobId } })
  }

  const renderJobItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.jobCard} onPress={() => goToJobDetails(item.id)}>
      <View style={styles.jobHeader}>
        <Text style={styles.jobTitle}>{item.title}</Text>
        <TouchableOpacity style={styles.saveButton} onPress={(e) => handleSaveJob(item.id, e)}>
          <Ionicons name="bookmark-outline" size={20} color="#6C5CE7" />
        </TouchableOpacity>
      </View>

      <Text style={styles.companyName}>{item.company}</Text>

      <View style={styles.jobDetails}>
        <View style={styles.detailItem}>
          <Ionicons name="location-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.location}</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="cash-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.salary}</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.posted}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.applyButton} onPress={() => goToJobDetails(item.id)}>
        <Text style={styles.applyButtonText}>Apply Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Jobs</Text>
        <TouchableOpacity style={styles.profileButton} onPress={() => router.push("/my-jobs")}>
          <Ionicons name="person-circle-outline" size={28} color="#6C5CE7" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search jobs by title, skills..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={20} color="#6C5CE7" />
        </TouchableOpacity>
      </View>

      <Text style={styles.resultsText}>Showing {filteredJobs.length} jobs near you</Text>

      <FlatList
        data={filteredJobs}
        renderItem={renderJobItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.jobsList}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/")}>
          <MaterialIcons name="home" size={24} color="#999" />
          <Text style={styles.tabBarText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <MaterialIcons name="work" size={24} color="#6C5CE7" />
          <Text style={[styles.tabBarText, styles.activeTabBarText]}>My Jobs</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/upskills")}>
          <MaterialIcons name="school" size={24} color="#999" />
          <Text style={styles.tabBarText}>Upskill</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/profile")}>
          <MaterialIcons name="person" size={24} color="#999" />
          <Text style={styles.tabBarText}>Profile</Text>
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: "white",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  profileButton: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  filterButton: {
    width: 40,
    height: 40,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 5,
  },
  jobsList: {
    padding: 15,
  },
  jobCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 5,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
  },
  saveButton: {
    padding: 5,
  },
  companyName: {
    fontSize: 16,
    color: "#666",
    marginBottom: 10,
  },
  jobDetails: {
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  detailText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: "#6C5CE7",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  applyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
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
  height: 60,
},
tabItem: {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
},
tabBarText: {
  fontSize: 12,
  color: "#999",
  marginTop: 4,
},
activeTabBarText: {
  color: "#6C5CE7",
},
})
