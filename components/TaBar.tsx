// components/TabBar.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

interface TabBarProps {
  activeTab: string;
}

const TabBar: React.FC<TabBarProps> = ({ activeTab }) => {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => router.push("/")}
      >
        <MaterialIcons 
          name="home" 
          size={24} 
          color={activeTab === "home" ? "#6C5CE7" : "#999"} 
        />
        <Text 
          style={[
            styles.tabBarText, 
            activeTab === "home" && styles.activeTabBarText
          ]}
        >
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => router.push("/my-jobs")}
      >
        <MaterialIcons 
          name="work" 
          size={24} 
          color={activeTab === "jobs" ? "#6C5CE7" : "#999"} 
        />
        <Text 
          style={[
            styles.tabBarText, 
            activeTab === "jobs" && styles.activeTabBarText
          ]}
        >
          My jobs
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => router.push("/upskills")}
      >
        <MaterialIcons 
          name="play-circle-outline" 
          size={24} 
          color={activeTab === "upskill" ? "#6C5CE7" : "#999"} 
        />
        <Text 
          style={[
            styles.tabBarText, 
            activeTab === "upskill" && styles.activeTabBarText
          ]}
        >
          Upskill
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => router.push("/profile")}
      >
        <MaterialIcons 
          name="person" 
          size={24} 
          color={activeTab === "profile" ? "#6C5CE7" : "#999"} 
        />
        <Text 
          style={[
            styles.tabBarText, 
            activeTab === "profile" && styles.activeTabBarText
          ]}
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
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
  tabBarText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  activeTabBarText: {
    color: "#6C5CE7",
  },
});

export default TabBar;