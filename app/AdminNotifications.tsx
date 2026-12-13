// app/admin/notifications.tsx
import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  SafeAreaView,
  ActivityIndicator,
  Switch,
  FlatList
} from "react-native";
import { useRouter } from "expo-router";
import { 
  sendTestNotification, 
  getAllNotificationTokens, 
  sendPushNotificationViaExpo 
} from "../lib/notifications";

// Define types
type User = {
  id: string;
  pushToken: string;
  platform: string;
  updatedAt: Date;
};

type NotificationHistory = {
  id: string;
  title: string;
  body: string;
  screen: string;
  sentAt: Date;
  recipients: number;
};

export default function NotificationAdminScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [targetScreen, setTargetScreen] = useState("/job-listing");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingUsers, setFetchingUsers] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [notificationHistory, setNotificationHistory] = useState<NotificationHistory[]>([]);
  const [fetchingHistory, setFetchingHistory] = useState(false);
  const [sendToAll, setSendToAll] = useState(true);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  // Fetch users with push tokens
  useEffect(() => {
    async function fetchUsers() {
      try {
        setFetchingUsers(true);
        const tokens = await getAllNotificationTokens();
        setUsers(tokens);
        console.log(`Found ${tokens.length} users with push tokens`);
      } catch (error) {
        console.error("Error fetching users:", error);
        Alert.alert("Error", "Failed to load users");
      } finally {
        setFetchingUsers(false);
      }
    }

    fetchUsers();
  }, []);

  // Fetch notification history
  const fetchNotificationHistory = async () => {
    try {
      setFetchingHistory(true);
      
      // For demo purposes, we'll use mock data
      const mockHistory: NotificationHistory[] = [
        {
          id: '1',
          title: 'New Job Alert',
          body: 'A new job matching your skills has been posted!',
          screen: '/job-listing',
          sentAt: new Date(Date.now() - 3600000), // 1 hour ago
          recipients: 12
        },
        {
          id: '2',
          title: 'Application Update',
          body: 'Your job application has been reviewed',
          screen: '/my-jobs',
          sentAt: new Date(Date.now() - 86400000), // 1 day ago
          recipients: 1
        }
      ];
      
      setNotificationHistory(mockHistory);
    } catch (error) {
      console.error("Error fetching notification history:", error);
      Alert.alert("Error", "Failed to load notification history");
    } finally {
      setFetchingHistory(false);
    }
  };

  // Load history when tab is shown
  useEffect(() => {
    if (showHistory) {
      fetchNotificationHistory();
    }
  }, [showHistory]);

  // Toggle user selection
  const toggleUserSelection = (userId: string) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  // Send notification to selected users or all users
  const sendNotification = async () => {
    if (!title || !body) {
      Alert.alert("Error", "Please enter both title and body");
      return;
    }

    setLoading(true);

    try {
      // Determine recipients
      const recipients = sendToAll 
        ? users 
        : users.filter(user => selectedUsers.includes(user.id));
      
      if (recipients.length === 0) {
        Alert.alert("Error", "No recipients selected");
        setLoading(false);
        return;
      }

      // Get tokens for selected users
      const tokens = recipients.map(user => user.pushToken);

      // For demo purposes, we'll just send a local notification
      await sendPushNotificationViaExpo(
        tokens, 
        title, 
        body, 
        { screen: targetScreen }
      );

      Alert.alert(
        "Success", 
        `Notification sent to ${recipients.length} users`,
        [{ text: "OK", onPress: () => {
          // Reset form
          setTitle("");
          setBody("");
          // Refresh history if showing
          if (showHistory) {
            fetchNotificationHistory();
          }
        }}]
      );
    } catch (error) {
      console.error("Error sending notification:", error);
      Alert.alert("Error", "Failed to send notification");
    } finally {
      setLoading(false);
    }
  };

  const sendTestLocalNotification = async () => {
    try {
      await sendTestNotification();
      Alert.alert("Success", "Test notification sent to this device");
    } catch (error) {
      console.error("Error sending test notification:", error);
      Alert.alert("Error", "Failed to send test notification");
    }
  };

  // Format date for display
  const formatDate = (date: Date) => {
    if (!date) {
      return "Pending...";
    }
    
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  // Render notification history item
  const renderHistoryItem = ({ item }: { item: NotificationHistory }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>{item.title}</Text>
        <Text style={styles.historyDate}>
          {item.sentAt ? formatDate(item.sentAt) : "Pending..."}
        </Text>
      </View>
      <Text style={styles.historyBody}>{item.body}</Text>
      <View style={styles.historyFooter}>
        <Text style={styles.historyRecipients}>
          Sent to: {item.recipients} recipients
        </Text>
        <Text style={styles.historyScreen}>
          Target: {item.screen}
        </Text>
      </View>
    </View>
  );

  // Render user item for selection
  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity 
      style={styles.userItem}
      onPress={() => toggleUserSelection(item.id)}
      disabled={sendToAll}
    >
      <View style={styles.userInfo}>
        <Text style={styles.userId}>User: {item.id.substring(0, 8)}...</Text>
        <Text style={styles.userPlatform}>
          Platform: {item.platform}
        </Text>
      </View>
      <View style={[
        styles.checkbox, 
        (sendToAll || selectedUsers.includes(item.id)) && styles.checkboxSelected
      ]} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification Admin</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, !showHistory && styles.activeTab]}
          onPress={() => setShowHistory(false)}
        >
          <Text style={[styles.tabText, !showHistory && styles.activeTabText]}>
            Send
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, showHistory && styles.activeTab]}
          onPress={() => setShowHistory(true)}
        >
          <Text style={[styles.tabText, showHistory && styles.activeTabText]}>
            History
          </Text>
        </TouchableOpacity>
      </View>

      {!showHistory ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Send Push Notification</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Title</Text>
              <TextInput 
                style={styles.input} 
                value={title} 
                onChangeText={setTitle} 
                placeholder="Notification title" 
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={body}
                onChangeText={setBody}
                placeholder="Notification message"
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Target Screen</Text>
              <TextInput
                style={styles.input}
                value={targetScreen}
                onChangeText={setTargetScreen}
                placeholder="/screen-name"
              />
              <Text style={styles.helperText}>
                The screen to navigate to when notification is tapped
              </Text>
            </View>

            <View style={styles.recipientsSection}>
              <View style={styles.recipientsHeader}>
                <Text style={styles.recipientsTitle}>Recipients</Text>
                <View style={styles.toggleContainer}>
                  <Text style={styles.toggleLabel}>Send to all</Text>
                  <Switch
                    value={sendToAll}
                    onValueChange={setSendToAll}
                    trackColor={{ false: "#767577", true: "#a8a5e6" }}
                    thumbColor={sendToAll ? "#6C5CE7" : "#f4f3f4"}
                  />
                </View>
              </View>

              {fetchingUsers ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color="#6C5CE7" />
                  <Text style={styles.loadingText}>Loading users...</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.recipientText}>
                    {sendToAll 
                      ? `All users (${users.length})` 
                      : `Selected: ${selectedUsers.length} of ${users.length} users`}
                  </Text>
                  
                  {!sendToAll && (
                    <FlatList
                      data={users}
                      renderItem={renderUserItem}
                      keyExtractor={(item) => item.id}
                      style={styles.usersList}
                      ListEmptyComponent={
                        <Text style={styles.emptyText}>No users with push tokens found</Text>
                      }
                    />
                  )}
                </>
              )}
            </View>

            <TouchableOpacity
              style={[styles.sendButton, (loading || fetchingUsers) && styles.disabledButton]}
              onPress={sendNotification}
              disabled={loading || fetchingUsers}
            >
              <Text style={styles.sendButtonText}>
                {loading ? "Sending..." : "Send Notification"}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.testButton}
              onPress={sendTestLocalNotification}
            >
              <Text style={styles.testButtonText}>Test Local Notification</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.historyContainer}>
          {fetchingHistory ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#6C5CE7" />
              <Text style={styles.loadingText}>Loading notification history...</Text>
            </View>
          ) : (
            <FlatList
              data={notificationHistory}
              renderItem={renderHistoryItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.historyList}
              ListEmptyComponent={
                <Text style={styles.emptyText}>No notification history found</Text>
              }
              refreshing={fetchingHistory}
              onRefresh={fetchNotificationHistory}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "white",
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: "#6C5CE7",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 8,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#6C5CE7",
  },
  tabText: {
    fontSize: 16,
    color: "#666",
  },
  activeTabText: {
    color: "#6C5CE7",
    fontWeight: "500",
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  helperText: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  recipientsSection: {
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 12,
  },
  recipientsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  recipientsTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  toggleLabel: {
    marginRight: 8,
    fontSize: 14,
    color: "#666",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#666",
  },
  recipientText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  usersList: {
    maxHeight: 200,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  userItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  userInfo: {
    flex: 1,
  },
  userId: {
    fontSize: 14,
    fontWeight: "500",
  },
  userPlatform: {
    fontSize: 12,
    color: "#666",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#ddd",
    marginLeft: 8,
  },
  checkboxSelected: {
    backgroundColor: "#6C5CE7",
    borderColor: "#6C5CE7",
  },
  sendButton: {
    backgroundColor: "#6C5CE7",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  disabledButton: {
    backgroundColor: "#a8a5e6",
  },
  sendButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
  testButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#6C5CE7",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  testButtonText: {
    color: "#6C5CE7",
    fontSize: 16,
    fontWeight: "500",
  },
  historyContainer: {
    flex: 1,
  },
  historyList: {
    padding: 16,
  },
  historyItem: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
  },
  historyDate: {
    fontSize: 12,
    color: "#666",
  },
  historyBody: {
    fontSize: 14,
    color: "#333",
    marginBottom: 12,
  },
  historyFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
  historyRecipients: {
    fontSize: 12,
    color: "#666",
  },
  historyScreen: {
    fontSize: 12,
    color: "#666",
  },
  emptyText: {
    textAlign: "center",
    padding: 20,
    color: "#666",
  },
});