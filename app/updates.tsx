import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useJobs } from "../context/JobContext"
import type { AppNotification } from "../lib/job-api"

const COLORS = {
  ink: "#1F3029",
  green: "#25634E",
  deepGreen: "#183F33",
  coral: "#D96B52",
  muted: "#7B8880",
  line: "#E2E8E2",
  canvas: "#F7F8F3",
  white: "#FFFFFF",
}

export default function UpdatesScreen() {
  const router = useRouter()
  const { notifications, unreadNotificationCount, markNotificationRead } = useJobs()

  const openNotification = (notification: AppNotification) => {
    markNotificationRead(notification.id)
    if (notification.type === "job-alert" && notification.jobId) {
      router.push({ pathname: "/job-details/[id]", params: { id: notification.jobId } })
      return
    }
    router.push("/my-jobs")
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
          </Pressable>
          <View style={styles.headerTitleGroup}>
            <Text style={styles.headerTitle}>Your inbox</Text>
            <Text style={styles.headerSubtitle}>{unreadNotificationCount} unread updates</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notification settings"
            onPress={() => router.push("/notification-settings")}
            style={styles.iconButton}
          >
            <Ionicons name="options-outline" size={21} color={COLORS.ink} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {notifications.length > 0 ? (
            <View style={styles.list}>
              {notifications.map((notification) => (
                <NotificationRow key={notification.id} notification={notification} onPress={() => openNotification(notification)} />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}><Ionicons name="notifications-off-outline" size={28} color={COLORS.green} /></View>
              <Text style={styles.emptyTitle}>Your inbox is clear</Text>
              <Text style={styles.emptyText}>Turn on job alerts and choose the roles you want to hear about.</Text>
              <Pressable onPress={() => router.push("/notification-settings")} style={styles.settingsButton}>
                <Text style={styles.settingsButtonText}>Set up alerts</Text>
                <Ionicons name="arrow-forward" size={15} color={COLORS.white} />
              </Pressable>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

function NotificationRow({ notification, onPress }: { notification: AppNotification; onPress: () => void }) {
  const isJobAlert = notification.type === "job-alert"
  const createdAt = new Date(notification.createdAt)
  const timestamp = Number.isNaN(createdAt.getTime()) ? "Recently" : createdAt.toLocaleString([], { dateStyle: "medium", timeStyle: "short" })

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.notificationRow, !notification.read && styles.unreadRow]}>
      <View style={[styles.notificationIcon, isJobAlert ? styles.alertIcon : styles.applicationIcon]}>
        <Ionicons name={isJobAlert ? "briefcase-outline" : "document-text-outline"} size={19} color={COLORS.white} />
      </View>
      <View style={styles.notificationCopy}>
        <View style={styles.titleRow}>
          <Text style={styles.notificationTitle} numberOfLines={1}>{notification.title}</Text>
          {!notification.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.notificationBody}>{notification.body}</Text>
        <Text style={styles.timestamp}>{timestamp}</Text>
      </View>
      <Ionicons name="chevron-forward" size={17} color={COLORS.muted} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.canvas },
  page: { flex: 1, backgroundColor: COLORS.canvas },
  header: { minHeight: 65, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 17, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.line },
  iconButton: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  headerTitleGroup: { flex: 1 },
  headerTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800" },
  headerSubtitle: { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  content: { padding: 18, paddingBottom: 32 },
  list: { gap: 9 },
  notificationRow: { flexDirection: "row", alignItems: "center", gap: 11, padding: 13, borderWidth: 1, borderColor: COLORS.line, borderRadius: 14, backgroundColor: COLORS.white },
  unreadRow: { borderColor: "#C6D9C8" },
  notificationIcon: { width: 40, height: 40, alignItems: "center", justifyContent: "center", borderRadius: 13 },
  alertIcon: { backgroundColor: COLORS.green },
  applicationIcon: { backgroundColor: COLORS.coral },
  notificationCopy: { flex: 1 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  notificationTitle: { flex: 1, color: COLORS.ink, fontSize: 12, fontWeight: "800" },
  unreadDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.coral },
  notificationBody: { color: COLORS.muted, fontSize: 11, lineHeight: 16, marginTop: 4 },
  timestamp: { color: COLORS.green, fontSize: 9, fontWeight: "700", marginTop: 6 },
  emptyState: { alignItems: "center", paddingHorizontal: 25, paddingVertical: 45, borderWidth: 1, borderColor: COLORS.line, borderRadius: 17, backgroundColor: COLORS.white },
  emptyIcon: { width: 56, height: 56, alignItems: "center", justifyContent: "center", borderRadius: 18, backgroundColor: "#EDF3EC" },
  emptyTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800", marginTop: 14 },
  emptyText: { color: COLORS.muted, fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 6 },
  settingsButton: { minHeight: 39, flexDirection: "row", alignItems: "center", gap: 8, marginTop: 17, paddingHorizontal: 14, borderRadius: 11, backgroundColor: COLORS.green },
  settingsButtonText: { color: COLORS.white, fontSize: 11, fontWeight: "700" },
})
