import { useMemo, type ComponentProps } from "react"
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useJobs } from "../context/JobContext"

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

export default function NotificationSettingsScreen() {
  const router = useRouter()
  const { jobs, notificationPreferences, updateNotificationPreferences, isReady } = useJobs()
  const categories = useMemo(() => [...new Set(jobs.map((job) => job.category))], [jobs])

  const togglePreference = (key: "jobAlertsEnabled" | "applicationUpdatesEnabled", value: boolean) => {
    updateNotificationPreferences({ ...notificationPreferences, [key]: value })
  }

  const toggleCategory = (category: string) => {
    const categories = notificationPreferences.preferredCategories.includes(category)
      ? notificationPreferences.preferredCategories.filter((item) => item !== category)
      : [...notificationPreferences.preferredCategories, category]
    updateNotificationPreferences({ ...notificationPreferences, preferredCategories: categories })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
          </Pressable>
          <Text style={styles.headerTitle}>Notification settings</Text>
          <View style={styles.iconSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.intro}>
            <View style={styles.introIcon}><Ionicons name="notifications-outline" size={22} color={COLORS.white} /></View>
            <Text style={styles.title}>Stay in the loop.</Text>
            <Text style={styles.subtitle}>Choose which updates make it to your Rojgaar inbox.</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>UPDATES</Text>
            <PreferenceRow
              icon="briefcase-outline"
              title="New job alerts"
              description="Get notified when matching roles are available."
              value={notificationPreferences.jobAlertsEnabled}
              onValueChange={(value) => togglePreference("jobAlertsEnabled", value)}
            />
            <View style={styles.separator} />
            <PreferenceRow
              icon="document-text-outline"
              title="Application updates"
              description="Know when your application is recorded."
              value={notificationPreferences.applicationUpdatesEnabled}
              onValueChange={(value) => togglePreference("applicationUpdatesEnabled", value)}
            />
          </View>

          <View style={styles.categorySection}>
            <View style={styles.categoryHeading}>
              <View>
                <Text style={styles.sectionLabel}>ROLE CATEGORIES</Text>
                <Text style={styles.categoryHint}>Pick the work you want to hear about.</Text>
              </View>
              <Text style={styles.selectionCount}>{notificationPreferences.preferredCategories.length} selected</Text>
            </View>
            <View style={styles.categoryGrid}>
              {categories.map((category) => {
                const selected = notificationPreferences.preferredCategories.includes(category)
                return (
                  <Pressable
                    key={category}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    onPress={() => toggleCategory(category)}
                    style={[styles.categoryChip, selected && styles.categoryChipSelected]}
                  >
                    <Ionicons name={selected ? "checkmark-circle" : "ellipse-outline"} size={16} color={selected ? COLORS.white : COLORS.muted} />
                    <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>{category}</Text>
                  </Pressable>
                )
              })}
            </View>
          </View>

          <View style={styles.noteRow}>
            <Ionicons name={isReady ? "cloud-done-outline" : "sync-outline"} size={17} color={COLORS.green} />
            <Text style={styles.noteText}>{isReady ? "Preferences save automatically on this device and sync to your demo account." : "Loading your notification preferences..."}</Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

function PreferenceRow({
  icon,
  title,
  description,
  value,
  onValueChange,
}: {
  icon: ComponentProps<typeof Ionicons>["name"]
  title: string
  description: string
  value: boolean
  onValueChange: (value: boolean) => void
}) {
  return (
    <View style={styles.preferenceRow}>
      <View style={styles.preferenceIcon}><Ionicons name={icon} size={19} color={COLORS.green} /></View>
      <View style={styles.preferenceCopy}>
        <Text style={styles.preferenceTitle}>{title}</Text>
        <Text style={styles.preferenceDescription}>{description}</Text>
      </View>
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#CAD3CC", true: "#8EB5A0" }}
        thumbColor={value ? COLORS.deepGreen : COLORS.white}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.canvas },
  page: { flex: 1, backgroundColor: COLORS.canvas },
  header: { minHeight: 58, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: COLORS.line, backgroundColor: COLORS.white },
  iconButton: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  iconSpacer: { width: 38 },
  headerTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800" },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 36 },
  intro: { marginBottom: 25 },
  introIcon: { width: 43, height: 43, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: COLORS.green, marginBottom: 15 },
  title: { color: COLORS.deepGreen, fontSize: 27, lineHeight: 33, fontWeight: "800" },
  subtitle: { color: COLORS.muted, fontSize: 13, lineHeight: 19, marginTop: 6 },
  section: { padding: 16, borderWidth: 1, borderColor: COLORS.line, borderRadius: 15, backgroundColor: COLORS.white },
  sectionLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "800", letterSpacing: 0.9 },
  preferenceRow: { minHeight: 75, flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 11 },
  preferenceIcon: { width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: 11, backgroundColor: "#EDF3EC" },
  preferenceCopy: { flex: 1 },
  preferenceTitle: { color: COLORS.ink, fontSize: 13, fontWeight: "700" },
  preferenceDescription: { color: COLORS.muted, fontSize: 11, lineHeight: 15, marginTop: 3 },
  separator: { height: 1, backgroundColor: COLORS.line },
  categorySection: { marginTop: 25 },
  categoryHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 },
  categoryHint: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  selectionCount: { color: COLORS.green, fontSize: 10, fontWeight: "700" },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryChip: { minHeight: 40, flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 12, borderWidth: 1, borderColor: COLORS.line, borderRadius: 20, backgroundColor: COLORS.white },
  categoryChipSelected: { borderColor: COLORS.deepGreen, backgroundColor: COLORS.deepGreen },
  categoryText: { color: COLORS.ink, fontSize: 11, fontWeight: "600" },
  categoryTextSelected: { color: COLORS.white },
  noteRow: { flexDirection: "row", alignItems: "flex-start", gap: 9, marginTop: 22, paddingHorizontal: 2 },
  noteText: { flex: 1, color: COLORS.muted, fontSize: 11, lineHeight: 16 },
})
