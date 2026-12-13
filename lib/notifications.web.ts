export async function checkAndRequestNotificationPermissions() {
  return false
}

export async function setupNotificationChannel() {}

export async function registerForPushNotifications(_userId: string) {
  return null
}

export function setupNotificationListeners() {
  return () => undefined
}

export async function getLastNotificationResponse() {
  return null
}

export async function sendTestNotification() {
  throw new Error("Local notifications are available on Android and iOS only.")
}

export async function getAllNotificationTokens() {
  return [
    { id: "demo-user-1", pushToken: "LocalToken-Device1", platform: "ios", updatedAt: new Date() },
    { id: "demo-user-2", pushToken: "LocalToken-Device2", platform: "android", updatedAt: new Date() },
  ]
}

export async function sendPushNotificationViaExpo(
  _tokens: string[],
  _title: string,
  _body: string,
  _data = {},
) {
  throw new Error("Push notifications are available on Android and iOS only.")
}