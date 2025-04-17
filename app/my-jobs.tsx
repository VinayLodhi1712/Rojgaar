// app/my-jobs.tsx
"use client"

import * as React from "react"
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, Image } from "react-native"
import { useRouter } from "expo-router"
import { MaterialIcons, Ionicons } from "@expo/vector-icons"
import { useJobs } from "../context/JobContext"

export default function MyJobsScreen() {
  const router = useRouter()
  const { appliedJobs, scheduledJobs, savedJobs } = useJobs()
  const [activeTab, setActiveTab] = React.useState("applied")

  const renderJobItem = ({ item }: { item: any }) => {
    // Check if we're in the saved jobs tab
    const isSavedTab = activeTab === "saved"
    
    return (
      <View style={styles.jobCard}>
        <View style={styles.companyLogo}>
          <View style={[styles.logoPlaceholder, { backgroundColor: "#FF6B00" }]}>
            <Text style={styles.logoText}>{item.company.charAt(0)}</Text>
          </View>
        </View>

        <View style={styles.jobDetails}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <Text style={styles.companyName}>{item.company}</Text>
          <Text style={styles.jobSalary}>₹ {item.salary}</Text>

          <View style={styles.locationRow}>
            <MaterialIcons name="location-on" size={12} color="#999" />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
        </View>

        <View style={styles.rightActions}>
          {isSavedTab ? (
            <TouchableOpacity style={styles.heartButton}>
              <Ionicons name="heart" size={20} color="#6C5CE7" />
            </TouchableOpacity>
          ) : item.interviewDate ? (
            <View style={styles.dateContainer}>
              <MaterialIcons name="event" size={16} color="#6C5CE7" />
              <Text style={styles.interviewDate}>{item.interviewDate}</Text>
            </View>
          ) : null}
        </View>
      </View>
    )
  }

  const renderContent = () => {
    if (activeTab === "applied") {
      return (
        <FlatList
          data={appliedJobs.length > 0 ? appliedJobs : mockAppliedJobs}
          renderItem={renderJobItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.jobList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No applied jobs yet</Text>
            </View>
          }
        />
      )
    } else if (activeTab === "scheduled") {
      return (
        <FlatList
          data={scheduledJobs.length > 0 ? scheduledJobs : mockScheduledJobs}
          renderItem={renderJobItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.jobList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No scheduled interviews</Text>
            </View>
          }
        />
      )
    } else {
      return (
        <FlatList
          data={savedJobs.length > 0 ? savedJobs : mockSavedJobs}
          renderItem={renderJobItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.jobList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No saved jobs</Text>
            </View>
          }
        />
      )
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Jobs</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <MaterialIcons name="notifications-none" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "applied" && styles.activeTab]}
          onPress={() => setActiveTab("applied")}
        >
          <Text style={[styles.tabText, activeTab === "applied" && styles.activeTabText]}>Applied Jobs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "scheduled" && styles.activeTab]}
          onPress={() => setActiveTab("scheduled")}
        >
          <Text style={[styles.tabText, activeTab === "scheduled" && styles.activeTabText]}>Scheduled Interview</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "saved" && styles.activeTab]}
          onPress={() => setActiveTab("saved")}
        >
          <Text style={[styles.tabText, activeTab === "saved" && styles.activeTabText]}>Saved Jobs</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>{renderContent()}</View>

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

// Mock data to match the screenshots
const mockAppliedJobs = [
  {
    id: "1",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    interviewDate: "07 Feb 2022",
    companyColor: "#FF6B00"
  },
  {
    id: "2",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    interviewDate: "07 Feb 2022",
    companyColor: "#FF6B00"
  },
  {
    id: "3",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    interviewDate: "09 Feb 2022",
    companyColor: "#FF6B00"
  }
]

const mockScheduledJobs = [
  {
    id: "1",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    interviewDate: "07 Feb 2022",
    companyColor: "#FF6B00"
  }
]

const mockSavedJobs = [
  {
    id: "1",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    companyColor: "#FF6B00"
  },
  {
    id: "2",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    companyColor: "#FF6B00"
  },
  {
    id: "3",
    title: "Delivery Executive",
    company: "Swiggy",
    salary: "20,000-30,000",
    location: "Hadapsar, Pune",
    companyColor: "#FF6B00"
  }
]

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  header: {
    backgroundColor: "#6C5CE7",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  headerIcon: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: "#6C5CE7",
  },
  tabText: {
    fontSize: 14,
    color: "#666",
  },
  activeTabText: {
    color: "#6C5CE7",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  jobList: {
    padding: 15,
    paddingBottom: 80, // Extra space for tab bar
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    height: 200,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#999",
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
    flexDirection: "row",
  },
  companyLogo: {
    marginRight: 15,
  },
  logoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  jobDetails: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  companyName: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  jobSalary: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontSize: 11,
    color: "#999",
    marginLeft: 4,
  },
  rightActions: {
    justifyContent: "center",
    alignItems: "flex-end",
    width: 50,
  },
  heartButton: {
    padding: 5,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0EDFF",
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  interviewDate: {
    fontSize: 10,
    color: "#6C5CE7",
    marginLeft: 2,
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