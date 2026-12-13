"use client"
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from "react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { MaterialIcons } from "@expo/vector-icons"
import { useJobs } from "../../context/JobContext"

export default function JobDetailsScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams()
  const { getJobById, applyForJob, isSaved, hasApplied, saveJob } = useJobs()
  const jobId = Array.isArray(id) ? id[0] : id

  // Get job details from context using the ID
  const jobDetails = getJobById(id as string)

  // If job not found, show error
  if (!jobDetails) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        </View>
        <View style={[styles.contentContainer, { justifyContent: "center", alignItems: "center" }]}>
          <Text style={{ fontSize: 18, fontWeight: "600" }}>Job not found</Text>
          <TouchableOpacity style={[styles.applyButton, { marginTop: 20 }]} onPress={() => router.push("/job-search")}>
            <Text style={styles.applyButtonText}>Go to Jobs</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  const goBack = () => {
    router.back()
  }

  const handleApplyForJob = () => {
    if (hasApplied(jobId)) {
      router.push("/my-jobs")
      return
    }
    // Apply for the job
    applyForJob(jobId)
    // Navigate to success screen
    router.push({ pathname: "/applied-success/[id]", params: { id: jobId } })
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerIcon}>
            <MaterialIcons name="share" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => saveJob(jobId)}>
            <MaterialIcons name={isSaved(jobId) ? "bookmark" : "bookmark-border"} size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <MaterialIcons name="notifications-none" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.jobHeader}>
        <View style={[styles.companyLogo, { backgroundColor: jobDetails.companyColor || "#6C5CE7" }]}>
          <Text style={styles.logoText}>{jobDetails.company.charAt(0)}</Text>
        </View>

        <View style={styles.jobInfo}>
          <Text style={styles.jobTitle}>{jobDetails.title}</Text>
          <View style={styles.companyRow}>
            <Text style={styles.companyName}>{jobDetails.company}</Text>
            <View style={[styles.companyDot, { backgroundColor: jobDetails.companyColor || "#6C5CE7" }]} />
          </View>
          <View style={styles.badgeContainer}>
            <View style={styles.verifiedBadge}>
              <MaterialIcons name="verified" size={14} color="#6C5CE7" />
              <Text style={styles.verifiedText}>Verified Job</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, styles.activeTab]}>
          <Text style={[styles.tabText, styles.activeTabText]}>Job Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>About Company</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.contentContainer}>
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <MaterialIcons name="location-on" size={18} color="#6C5CE7" />
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{jobDetails.location}</Text>
          </View>

          <View style={styles.detailItem}>
            <MaterialIcons name="school" size={18} color="#6C5CE7" />
            <Text style={styles.detailLabel}>Education</Text>
            <Text style={styles.detailValue}>12th Pass & Above</Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <MaterialIcons name="access-time" size={18} color="#6C5CE7" />
            <Text style={styles.detailLabel}>Posted</Text>
            <Text style={styles.detailValue}>{jobDetails.posted || "Recently"}</Text>
          </View>

          <View style={styles.detailItem}>
            <MaterialIcons name="attach-money" size={18} color="#6C5CE7" />
            <Text style={styles.detailLabel}>Salary</Text>
            <Text style={styles.detailValue}>{jobDetails.salary}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Job Description</Text>
          <Text style={styles.descriptionText}>
            {jobDetails.description || "No description available for this job."}
          </Text>
        </View>

        {jobDetails.responsibilities && jobDetails.responsibilities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Responsibilities</Text>
            {jobDetails.responsibilities.map((item, index) => (
              <View key={index} style={styles.bulletItem}>
                <View style={styles.bulletPoint} />
                <Text style={styles.bulletText}>{item}</Text>
              </View>
            ))}
          </View>
        )}

        {jobDetails.requirements && jobDetails.requirements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Requirements</Text>
            {jobDetails.requirements.map((item, index) => (
              <View key={index} style={styles.bulletItem}>
                <View style={styles.bulletPoint} />
                <Text style={styles.bulletText}>{item}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.callButtonText}>Call</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.chatButton}>
          <Text style={styles.chatButtonText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.applyButton} onPress={handleApplyForJob}>
          <Text style={styles.applyButtonText}>{hasApplied(jobId) ? "View application" : "Apply now"}</Text>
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
  headerActions: {
    flexDirection: "row",
  },
  headerIcon: {
    marginLeft: 15,
  },
  jobHeader: {
    padding: 20,
    backgroundColor: "white",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  companyLogo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    overflow: "hidden",
    marginRight: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  companyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  companyName: {
    fontSize: 16,
    color: "#666",
  },
  companyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 5,
  },
  badgeContainer: {
    flexDirection: "row",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(108, 92, 231, 0.1)",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: 12,
    color: "#6C5CE7",
    marginLeft: 4,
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
    borderBottomWidth: 2,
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
  contentContainer: {
    flex: 1,
    padding: 15,
  },
  detailsRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  detailItem: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 5,
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  section: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "flex-start",
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#6C5CE7",
    marginTop: 7,
    marginRight: 8,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 80,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
  },
  callButton: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  callButtonText: {
    fontSize: 16,
    color: "#666",
  },
  chatButton: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  chatButtonText: {
    fontSize: 16,
    color: "#666",
  },
  applyButton: {
    flex: 2,
    height: 45,
    backgroundColor: "#6C5CE7",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
})
