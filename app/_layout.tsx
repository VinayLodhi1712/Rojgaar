// app/_layout.tsx
import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import {
  DarkTheme,
  DefaultTheme,
  Theme,
  ThemeProvider,
} from "@react-navigation/native";
import { Platform } from "react-native";
import PortalHost from "../components/PortalHost";
import { JobProvider } from "~/context/JobContext";

// Define the navigation themes
const NAV_THEME = {
  light: {
    primary: "#6C5CE7",
    background: "#FFFFFF",
    card: "#FFFFFF",
    text: "#333333",
    border: "#EEEEEE",
    notification: "#FF3B30",
  },
  dark: {
    primary: "#6C5CE7",
    background: "#121212",
    card: "#1E1E1E",
    text: "#FFFFFF",
    border: "#2C2C2C",
    notification: "#FF453A",
  },
};

const LIGHT_THEME: Theme = {
  ...DefaultTheme,
  colors: NAV_THEME.light,
};
const DARK_THEME: Theme = {
  ...DarkTheme,
  colors: NAV_THEME.dark,
};

export { ErrorBoundary } from "expo-router";

// Helper function to set Android navigation bar color
const setAndroidNavigationBar = (colorScheme: "light" | "dark") => {
  if (Platform.OS === "android") {
    try {
      const NavigationBar = require("expo-navigation-bar");
      NavigationBar.setBackgroundColorAsync(
        colorScheme === "dark" ? "#1E1E1E" : "#FFFFFF"
      );
      NavigationBar.setButtonStyleAsync(
        colorScheme === "dark" ? "light" : "dark"
      );
    } catch (e) {
      // Navigation bar module might not be available
      console.warn("Could not set navigation bar color:", e);
    }
  }
};

export default function RootLayout() {
  const hasMounted = React.useRef(false);
  const colorScheme = useColorScheme() as "light" | "dark";
  const isDarkColorScheme = colorScheme === "dark";
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = React.useState(false);

  React.useLayoutEffect(() => {
    if (hasMounted.current) {
      return;
    }

    if (Platform.OS === "web") {
      document.documentElement.classList.add("bg-background");
    }
    setAndroidNavigationBar(colorScheme);
    setIsColorSchemeLoaded(true);
    hasMounted.current = true;
  }, []);

  if (!isColorSchemeLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={isDarkColorScheme ? DARK_THEME : LIGHT_THEME}>
        <JobProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ title: "Rojgaar" }} />
            <Stack.Screen
              name="job-details/[id]" // This matches your folder structure
              options={{ title: "Job Details" }}
            />
            <Stack.Screen
              name="applied-success/[id]" // This matches your file
              options={{ title: "Application Successful" }}
            />
            <Stack.Screen name="my-jobs" options={{ title: "My Jobs" }} />
            <Stack.Screen name="updates" options={{ title: "Notifications" }} />
            <Stack.Screen name="notification-settings" options={{ title: "Notification Settings" }} />
            <Stack.Screen name="experience" options={{ title: "Experience" }} />
            <Stack.Screen name="filter" options={{ title: "Filter Jobs" }} />
            <Stack.Screen name="job-category" options={{ title: "Job Category" }} />
            <Stack.Screen name="job-listing" options={{ title: "Job Listings" }} />
            <Stack.Screen name="job-search" options={{ title: "Find Jobs" }} />
            <Stack.Screen
              name="language-selection"
              options={{ title: "Select Language" }}
            />
            <Stack.Screen name="enable-location" options={{ title: "Location" }} />
            <Stack.Screen
              name="enter-mobile"
              options={{ title: "Mobile Number" }}
            />
            <Stack.Screen
              name="enter-otp"
              options={{ title: "OTP Verification" }}
            />
            <Stack.Screen
              name="personal-details"
              options={{ title: "Personal Details" }}
            />
            <Stack.Screen name="success-screen" options={{ title: "Success" }} />
            <Stack.Screen name="AdminNotifications" options={{ title: "Notifications Admin" }} />
          </Stack>
          <PortalHost />
        </JobProvider>
    </ThemeProvider>
  );
}