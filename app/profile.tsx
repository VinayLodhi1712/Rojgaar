// app/profile.tsx
"use client";

import * as React from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image, ScrollView } from "react-native";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import TabBar from "../components/TaBar";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity style={styles.headerIcon} onPress={() => router.push("/updates")}>
          <MaterialIcons name="notifications-none" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: "https://i.ibb.co/VMZrX7j/avatar.png" }}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Vijay Gore</Text>
              <Text style={styles.profileEmail}>vijaygore@gmail.com</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color="#6C5CE7" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Career Preferences</Text>
            <TouchableOpacity style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color="#6C5CE7" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Preferred Location</Text>
              <Text style={styles.preferenceValue}>Pune</Text>
            </View>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Preferred Salary</Text>
              <Text style={styles.preferenceValue}>20,000-30,000</Text>
            </View>
          </View>
          
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Preferred Shift</Text>
              <Text style={styles.preferenceValue}>Any</Text>
            </View>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Employment Type</Text>
              <Text style={styles.preferenceValue}>Full Time</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Basic Details</Text>
            <TouchableOpacity style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color="#6C5CE7" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Email Id</Text>
              <Text style={styles.preferenceValue}>vijaygore@gmail.com</Text>
            </View>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Total Experience</Text>
              <Text style={styles.preferenceValue}>3 Years</Text>
            </View>
          </View>
          
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Mobile No.</Text>
              <Text style={styles.preferenceValue}>9987543235</Text>
            </View>
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Qualification</Text>
              <Text style={styles.preferenceValue}>Graduate</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Resume</Text>
            <TouchableOpacity style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color="#6C5CE7" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.resumeContainer}>
            <View style={styles.folderIcon}>
              <MaterialIcons name="folder" size={24} color="#FFB74D" />
            </View>
            <View style={styles.resumeDetails}>
              <Text style={styles.resumeName}>Vijay_gore.pdf</Text>
              <Text style={styles.resumeDate}>Feb 3 2022</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.settingsRow} onPress={() => router.push("/notification-settings")}>
          <View style={styles.settingsCopy}>
            <Text style={styles.settingsTitle}>Notification settings</Text>
            <Text style={styles.settingsSubtitle}>Choose job alerts and updates</Text>
          </View>
          <MaterialIcons name="chevron-right" size={22} color="#7B8880" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>LOGOUT</Text>
          <MaterialIcons name="power-settings-new" size={20} color="#6C5CE7" />
        </TouchableOpacity>
      </ScrollView>

      <TabBar activeTab="profile" />
    </SafeAreaView>
  );
}

// Continuing app/profile.tsx styles...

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
    content: {
      flex: 1,
      padding: 15,
      paddingBottom: 80,
    },
    profileCard: {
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
    profileHeader: {
      flexDirection: "row",
      alignItems: "center",
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: "#6C5CE7",
    },
    profileInfo: {
      flex: 1,
      marginLeft: 15,
    },
    profileName: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
    },
    profileEmail: {
      fontSize: 14,
      color: "#666",
      marginTop: 2,
    },
    editButton: {
      width: 30,
      height: 30,
      justifyContent: "center",
      alignItems: "center",
    },
    sectionCard: {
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
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
    },
    preferenceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    preferenceItem: {
      flex: 1,
    },
    preferenceLabel: {
      fontSize: 12,
      color: "#999",
      marginBottom: 2,
    },
    preferenceValue: {
      fontSize: 14,
      color: "#333",
    },
    resumeContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    folderIcon: {
      marginRight: 10,
    },
    resumeDetails: {
      flex: 1,
    },
    resumeName: {
      fontSize: 14,
      color: "#333",
      fontWeight: "500",
    },
    resumeDate: {
      fontSize: 12,
      color: "#999",
      marginTop: 2,
    },
    logoutButton: {
      flexDirection: "row",
      backgroundColor: "white",
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    settingsRow: {
      backgroundColor: "white",
      borderRadius: 10,
      paddingHorizontal: 15,
      paddingVertical: 13,
      marginBottom: 15,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    settingsCopy: {
      flex: 1,
    },
    settingsTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: "#333",
    },
    settingsSubtitle: {
      fontSize: 12,
      color: "#7B8880",
      marginTop: 3,
    },
    logoutText: {
      fontSize: 14,
      fontWeight: "600",
      color: "#6C5CE7",
      marginRight: 8,
    },
  });