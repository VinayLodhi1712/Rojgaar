// app/upskills.tsx
"use client";

import * as React from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, Image } from "react-native";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import TabBar from "../components/TaBar";

interface Program {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
}

const upskillVideos: Program[] = [
  {
    id: "1",
    title: "Spoken English | Class 1 by Suman",
    description: "Learn English speaking from the very beginning",
    thumbnail: "https://i.ibb.co/rkCBGGn/spoken-english.jpg",
  },
  {
    id: "2",
    title: "Essential Soft Skills for Teachers",
    description: "Learn essential soft skills for teaching professionals",
    thumbnail: "https://i.ibb.co/0jZ3N7f/soft-skills.jpg",
  },
  {
    id: "3",
    title: "Spoken English | Class 2 by Suman Ma'am",
    description: "Continue your English learning journey",
    thumbnail: "https://i.ibb.co/rkCBGGn/spoken-english.jpg",
  },
];

const govPrograms: Program[] = [
  {
    id: "4",
    title: "National Programme on Technology Enhanced Learning (NPTEL)",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et",
  },
  {
    id: "5",
    title: "यशवंतराव चव्हाण महाराष्ट्र मुक्त विद्यापीठ",
    description: "वैश्विक शिक्षण आधी मराठीतून अभ्यासक्रम वेगर छोटा मराठी आहे. मराठी जातिनिश एकूण दे, व वासाहतिक अहिराणी. ते चालविले विशेष.",
  },
  {
    id: "6",
    title: "सर्टिफिकेट स्टुडन्ट्स मेनेजमेंट",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et",
  },
  {
    id: "7",
    title: "Government Jobs 2022 Latest Govt Jobs 76182 Vacancies",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et",
  },
];

export default function UpskillsScreen() {
  const [activeTab, setActiveTab] = React.useState("videos");

  const renderVideoItem = ({ item }: { item: Program }) => (
    <TouchableOpacity style={styles.videoCard}>
      {item.thumbnail ? (
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
      ) : (
        <View style={styles.thumbnailPlaceholder}>
          <MaterialIcons name="play-circle-outline" size={40} color="#6C5CE7" />
        </View>
      )}
      <View style={styles.playButton}>
        <MaterialIcons name="play-arrow" size={24} color="white" />
      </View>
      <Text style={styles.videoTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  const renderProgramItem = ({ item }: { item: Program }) => (
    <TouchableOpacity style={styles.programCard}>
      <Text style={styles.programTitle}>{item.title}</Text>
      <Text style={styles.programDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  const renderContent = () => {
    if (activeTab === "videos") {
      return (
        <FlatList
          data={upskillVideos}
          renderItem={renderVideoItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.contentList}
        />
      );
    } else {
      return (
        <FlatList
          data={govPrograms}
          renderItem={renderProgramItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.contentList}
        />
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upskills</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <MaterialIcons name="notifications-none" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "videos" && styles.activeTab]}
          onPress={() => setActiveTab("videos")}
        >
          <Text style={[styles.tabText, activeTab === "videos" && styles.activeTabText]}>Upskill Videos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "programs" && styles.activeTab]}
          onPress={() => setActiveTab("programs")}
        >
          <Text style={[styles.tabText, activeTab === "programs" && styles.activeTabText]}>Gov Programs</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>{renderContent()}</View>

      <TabBar activeTab="upskill" />
    </SafeAreaView>
  );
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
    borderBottomWidth: 2,
    borderBottomColor: "#6C5CE7",
  },
  tabText: {
    fontSize: 12,
    color: "#666",
  },
  activeTabText: {
    color: "#6C5CE7",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  contentList: {
    padding: 15,
    paddingBottom: 80, // Extra space for tab bar
  },
  videoCard: {
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  thumbnail: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  thumbnailPlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  playButton: {
    position: "absolute",
    top: "40%",
    left: "45%",
    backgroundColor: "rgba(108, 92, 231, 0.8)",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    padding: 12,
  },
  programCard: {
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
  programTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  programDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});