import * as Notifications from "expo-notifications"
import * as Device from "expo-device"
import { Platform } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
})

export async function checkAndRequestNotificationPermissions() {
  if (Platform.OS === "web" || !Device.isDevice) return false

  const { status: currentStatus } = await Notifications.getPermissionsAsync()
  if (currentStatus === "granted") return true

  const { status } = await Notifications.requestPermissionsAsync()
  return status === "granted"
}

export async function setupNotificationChannel() {
  if (Platform.OS !== "android") return

  await Notifications.setNotificationChannelAsync("default", {
    name: "Default",
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#25634E",
  })
}

export async function registerForPushNotifications(userId: string) {
  try {
    await setupNotificationChannel()
    if (!(await checkAndRequestNotificationPermissions())) return null

    await AsyncStorage.setItem("notificationUserId", userId)
    const storedDeviceId = await AsyncStorage.getItem("deviceId")
    const deviceId = storedDeviceId ?? `${Device.deviceName || "device"}-${Math.random().toString(36).slice(2, 10)}`
    await AsyncStorage.setItem("deviceId", deviceId)
    return `LocalToken-${deviceId}`
  } catch (error) {
    console.error("Notification setup failed.", error)
    return null
  }
}

export function setupNotificationListeners(
  onReceive: (notification: Notifications.Notification) => void,
  onResponse: (response: Notifications.NotificationResponse) => void,
) {
  const receivedSubscription = Notifications.addNotificationReceivedListener(onReceive)
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(onResponse)

  return () => {
    receivedSubscription.remove()
    responseSubscription.remove()
  }
}

export async function getLastNotificationResponse() {
  return Notifications.getLastNotificationResponseAsync()
}

export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Test Notification",
      body: "This is a local test notification from Rojgaar.",
      data: { screen: "/job-search" },
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 1 },
  })
}

export async function getAllNotificationTokens() {
  return [
    { id: "demo-user-1", pushToken: "LocalToken-Device1", platform: "ios", updatedAt: new Date() },
    { id: "demo-user-2", pushToken: "LocalToken-Device2", platform: "android", updatedAt: new Date() },
  ]
}

export async function sendPushNotificationViaExpo(tokens: string[], title: string, body: string, data = {}) {
  await Notifications.scheduleNotificationAsync({
    content: { title, body, data },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 1 },
  })
  return { status: "success", recipients: tokens.length }
}