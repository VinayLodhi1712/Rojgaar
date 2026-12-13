import { useState } from "react"
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useJobs } from "../context/JobContext"

const CATEGORIES = ["All jobs", "Delivery", "Retail", "Warehouse", "Hospitality", "Sales"]

export default function HomeScreen() {
  const router = useRouter()
  const { jobs, isReady, isSaved, saveJob, unreadNotificationCount } = useJobs()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All jobs")

  const filteredJobs = jobs.filter((job) => {
    const searchText = `${job.title} ${job.company} ${job.location} ${job.category} ${job.tags.join(" ")}`.toLowerCase()
    const matchesQuery = searchText.includes(query.trim().toLowerCase())
    const matchesCategory = category === "All jobs" || job.category === category
    return matchesQuery && matchesCategory
  })

  const openJob = (id: string) => {
    router.push({ pathname: "/job-details/[id]", params: { id } })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.brandLockup}>
              <View style={styles.brandMark}><Text style={styles.brandMarkText}>r</Text></View>
              <View>
                <Text style={styles.brandName}>rojgaar</Text>
                <Text style={styles.brandCaption}>GOOD WORK, CLOSER.</Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="View your job activity"
              onPress={() => router.push("/updates")}
              style={styles.headerButton}
            >
              <Ionicons name="notifications-outline" size={21} color={COLORS.ink} />
              {unreadNotificationCount > 0 && <View style={styles.notificationDot} />}
            </Pressable>
          </View>

          <View style={styles.intro}>
            <View style={styles.eyebrowRow}>
              <View style={styles.liveDot} />
              <Text style={styles.eyebrow}>OPPORTUNITY IS OUT THERE</Text>
            </View>
            <Text style={styles.headline}>Find work that{`\n`}works for you.</Text>
            <Text style={styles.subheading}>Real local roles. Clear pay. Your next step starts here.</Text>
          </View>

          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color={COLORS.green} />
            <TextInput
              accessibilityLabel="Search jobs, companies, or locations"
              value={query}
              onChangeText={setQuery}
              placeholder="Role, company, or area"
              placeholderTextColor={COLORS.muted}
              returnKeyType="search"
              style={styles.searchInput}
            />
            {query.length > 0 && (
              <Pressable accessibilityLabel="Clear search" onPress={() => setQuery("")} hitSlop={10}>
                <Ionicons name="close-circle" size={19} color={COLORS.muted} />
              </Pressable>
            )}
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={15} color={COLORS.coral} />
            <Text style={styles.locationText}>Opportunities across India</Text>
            <View style={styles.locationDivider} />
            <Text style={styles.locationHint}>Updated daily</Text>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Browse by work</Text>
              <Text style={styles.sectionCaption}>A good fit is a few taps away</Text>
            </View>
            <Ionicons name="arrow-down-outline" size={19} color={COLORS.green} />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {CATEGORIES.map((item) => {
              const isActive = category === item
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  onPress={() => setCategory(item)}
                  style={[styles.categoryChip, isActive && styles.categoryChipActive]}
                >
                  <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{item}</Text>
                </Pressable>
              )
            })}
          </ScrollView>

          <View style={styles.listHeading}>
            <View>
              <Text style={styles.sectionTitle}>Picked for you</Text>
              <Text style={styles.sectionCaption}>{isReady ? `${filteredJobs.length} open roles` : "Finding today's roles"}</Text>
            </View>
            <Pressable onPress={() => router.push("/job-search")} style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>Search all</Text>
              <Ionicons name="arrow-forward" size={15} color={COLORS.green} />
            </Pressable>
          </View>

          {!isReady ? (
            <View style={styles.loadingState}><ActivityIndicator color={COLORS.green} /></View>
          ) : filteredJobs.length > 0 ? (
            <View style={styles.jobList}>
              {filteredJobs.map((job, index) => (
                <View key={job.id} style={[styles.jobCard, index === 0 && styles.featuredJobCard]}>
                  <View style={styles.jobTopLine}>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => openJob(job.id)}
                      style={styles.jobMain}
                    >
                      <View style={[styles.companyBadge, { backgroundColor: job.companyColor }]}>
                        <Text style={styles.companyInitial}>{job.company.slice(0, 1)}</Text>
                      </View>
                      <View style={styles.jobTitleGroup}>
                        <Text style={styles.companyName} numberOfLines={1}>{job.company}</Text>
                        <Text style={styles.jobTitle} numberOfLines={2}>{job.title}</Text>
                      </View>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={isSaved(job.id) ? "Remove saved job" : "Save job"}
                      onPress={() => saveJob(job.id)}
                      hitSlop={8}
                      style={styles.bookmarkButton}
                    >
                      <Ionicons
                        name={isSaved(job.id) ? "bookmark" : "bookmark-outline"}
                        size={20}
                        color={isSaved(job.id) ? COLORS.coral : COLORS.ink}
                      />
                    </Pressable>
                  </View>

                  <View style={styles.jobMetaRow}>
                    <View style={styles.metaItem}>
                      <Ionicons name="location-outline" size={15} color={COLORS.muted} />
                      <Text style={styles.metaText} numberOfLines={1}>{job.location}</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Ionicons name="time-outline" size={15} color={COLORS.muted} />
                      <Text style={styles.metaText}>{job.posted}</Text>
                    </View>
                  </View>

                  <View style={styles.jobBottomLine}>
                    <View>
                      <Text style={styles.salaryLabel}>MONTHLY PAY</Text>
                      <Text style={styles.salaryText}>{job.salary}</Text>
                    </View>
                    <Pressable accessibilityRole="button" onPress={() => openJob(job.id)} style={styles.detailsButton}>
                      <Text style={styles.detailsButtonText}>View role</Text>
                      <Ionicons name="open-outline" size={15} color={COLORS.white} />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={28} color={COLORS.green} />
              <Text style={styles.emptyTitle}>No roles match that search</Text>
              <Text style={styles.emptyText}>Try another title, area, or work category.</Text>
              <Pressable onPress={() => { setQuery(""); setCategory("All jobs") }} style={styles.resetButton}>
                <Text style={styles.resetButtonText}>Clear filters</Text>
              </Pressable>
            </View>
          )}
          <View style={styles.bottomSpacer} />
        </ScrollView>

        <View style={styles.tabBar}>
          <View style={styles.activeTab}>
            <Ionicons name="compass" size={20} color={COLORS.green} />
            <Text style={styles.activeTabText}>Explore</Text>
          </View>
          <Pressable style={styles.tab} onPress={() => router.push("/my-jobs")}>
            <Ionicons name="briefcase-outline" size={20} color={COLORS.muted} />
            <Text style={styles.tabText}>My jobs</Text>
          </Pressable>
          <Pressable style={styles.tab} onPress={() => router.push("/upskills")}>
            <Ionicons name="sparkles-outline" size={20} color={COLORS.muted} />
            <Text style={styles.tabText}>Learn</Text>
          </Pressable>
          <Pressable style={styles.tab} onPress={() => router.push("/profile")}>
            <Ionicons name="person-outline" size={20} color={COLORS.muted} />
            <Text style={styles.tabText}>Profile</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

const COLORS = {
  ink: "#1F3029",
  green: "#25634E",
  deepGreen: "#183F33",
  coral: "#D96B52",
  muted: "#7B8880",
  line: "#E2E8E2",
  canvas: "#F7F8F3",
  white: "#FFFFFF",
  lime: "#E5EEA7",
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.canvas },
  page: { flex: 1, backgroundColor: COLORS.canvas },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 27 },
  brandLockup: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: { width: 40, height: 40, borderRadius: 13, backgroundColor: COLORS.green, alignItems: "center", justifyContent: "center" },
  brandMarkText: { color: COLORS.lime, fontSize: 26, fontWeight: "800", lineHeight: 30 },
  brandName: { color: COLORS.deepGreen, fontSize: 19, fontWeight: "800" },
  brandCaption: { color: COLORS.muted, fontSize: 8, fontWeight: "700", letterSpacing: 1.1, marginTop: 1 },
  headerButton: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center" },
  notificationDot: { position: "absolute", right: 9, top: 8, width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.coral, borderWidth: 1, borderColor: COLORS.white },
  intro: { marginBottom: 20 },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 9 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.coral },
  eyebrow: { color: COLORS.green, fontSize: 10, fontWeight: "800", letterSpacing: 1.05 },
  headline: { color: COLORS.deepGreen, fontSize: 33, lineHeight: 38, fontWeight: "800" },
  subheading: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginTop: 8 },
  searchBox: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 11, paddingHorizontal: 15, borderRadius: 15, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line },
  searchInput: { flex: 1, color: COLORS.ink, fontSize: 15, paddingVertical: 13, outlineStyle: "none" } as never,
  locationRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12, marginBottom: 27 },
  locationText: { color: COLORS.ink, fontSize: 12, fontWeight: "600" },
  locationDivider: { width: 1, height: 12, backgroundColor: COLORS.line, marginHorizontal: 2 },
  locationHint: { color: COLORS.muted, fontSize: 11 },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { color: COLORS.ink, fontSize: 18, fontWeight: "800" },
  sectionCaption: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  categoryRow: { gap: 8, paddingRight: 20, marginBottom: 25 },
  categoryChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white },
  categoryChipActive: { backgroundColor: COLORS.deepGreen, borderColor: COLORS.deepGreen },
  categoryText: { color: COLORS.ink, fontSize: 12, fontWeight: "600" },
  categoryTextActive: { color: COLORS.white },
  listHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 13 },
  viewAllButton: { flexDirection: "row", alignItems: "center", gap: 5, paddingVertical: 7 },
  viewAllText: { color: COLORS.green, fontSize: 12, fontWeight: "700" },
  loadingState: { minHeight: 140, alignItems: "center", justifyContent: "center" },
  jobList: { gap: 11 },
  jobCard: { padding: 15, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, backgroundColor: COLORS.white },
  featuredJobCard: { borderColor: "#C9D9C7" },
  jobTopLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  jobMain: { flex: 1, flexDirection: "row", alignItems: "center", gap: 11, paddingRight: 10 },
  companyBadge: { width: 44, height: 44, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  companyInitial: { color: COLORS.white, fontSize: 17, fontWeight: "800" },
  jobTitleGroup: { flex: 1 },
  companyName: { color: COLORS.muted, fontSize: 11, fontWeight: "600", marginBottom: 3 },
  jobTitle: { color: COLORS.ink, fontSize: 15, lineHeight: 19, fontWeight: "800" },
  bookmarkButton: { width: 34, height: 34, alignItems: "center", justifyContent: "center" },
  jobMetaRow: { flexDirection: "row", gap: 13, marginTop: 15, marginBottom: 13 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1 },
  metaText: { color: COLORS.muted, fontSize: 11, flexShrink: 1 },
  jobBottomLine: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: COLORS.line, paddingTop: 12 },
  salaryLabel: { color: COLORS.muted, fontSize: 8, fontWeight: "800", letterSpacing: 0.8, marginBottom: 3 },
  salaryText: { color: COLORS.deepGreen, fontSize: 12, fontWeight: "800" },
  detailsButton: { minHeight: 36, flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 12, borderRadius: 10, backgroundColor: COLORS.green },
  detailsButtonText: { color: COLORS.white, fontSize: 11, fontWeight: "700" },
  emptyState: { alignItems: "center", paddingHorizontal: 22, paddingVertical: 32, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, backgroundColor: COLORS.white },
  emptyTitle: { color: COLORS.ink, fontSize: 15, fontWeight: "800", marginTop: 11 },
  emptyText: { color: COLORS.muted, fontSize: 12, textAlign: "center", marginTop: 5 },
  resetButton: { marginTop: 15, paddingHorizontal: 15, paddingVertical: 9, borderRadius: 10, backgroundColor: COLORS.deepGreen },
  resetButtonText: { color: COLORS.white, fontSize: 12, fontWeight: "700" },
  bottomSpacer: { height: 24 },
  tabBar: { minHeight: 65, flexDirection: "row", alignItems: "center", justifyContent: "space-around", backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: COLORS.line, paddingHorizontal: 8, paddingBottom: 3 },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4, minHeight: 54 },
  activeTab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4, minHeight: 54 },
  activeTabText: { color: COLORS.green, fontSize: 10, fontWeight: "800" },
  tabText: { color: COLORS.muted, fontSize: 10, fontWeight: "600" },
})