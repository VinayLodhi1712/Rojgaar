"use client"
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from "react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { MaterialIcons } from "@expo/vector-icons"
import { useJobs } from "../../context/JobContext"

export default function AppliedSuccessScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams()
  const { getJobById } = useJobs()

  // Get job details from context using the ID
  const jobDetails = getJobById(id as string)

  // If job not found, show error
  if (!jobDetails) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.content, { justifyContent: "center", alignItems: "center" }]}>
          <Text style={{ fontSize: 18, fontWeight: "600" }}>Job not found</Text>
          <TouchableOpacity style={[styles.okayButton, { marginTop: 20 }]} onPress={() => router.push("/")}>
            <Text style={styles.okayButtonText}>Go to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  const goToMyJobs = () => {
    router.push("/my-jobs")
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <MaterialIcons name="check" size={60} color="white" />
        </View>

        <Text style={styles.successTitle}>Applied Successfully</Text>

        <Text style={styles.successMessage}>
          Your application for the {jobDetails.title} at {jobDetails.company} is submitted successfully.
        </Text>

        <TouchableOpacity style={styles.okayButton} onPress={goToMyJobs}>
          <Text style={styles.okayButtonText}>Okay</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/")}>
          <MaterialIcons name="home" size={24} color="#999" />
          <Text style={styles.tabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push("/my-jobs")}>
          <MaterialIcons name="work" size={24} color="#6C5CE7" />
          <Text style={[styles.tabText, styles.tabTextActive]}>My jobs</Text>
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
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#6C5CE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#6C5CE7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
    marginBottom: 15,
  },
  successMessage: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 24,
  },
  okayButton: {
    width: "100%",
    height: 50,
    backgroundColor: "#6C5CE7",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  okayButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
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
