import { Platform } from "react-native"
import type { Job } from "./job-data"

const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL
const API_BASE_URL = (configuredApiUrl ?? (__DEV__ && Platform.OS === "web" ? "http://localhost:4000" : undefined))
  ?.replace(/\/$/, "")

export interface RemoteJobState {
  jobs: Job[]
  savedJobIds: string[]
  appliedJobIds: string[]
  notificationPreferences: NotificationPreferences
  notifications: AppNotification[]
}

export interface NotificationPreferences {
  jobAlertsEnabled: boolean
  applicationUpdatesEnabled: boolean
  preferredCategories: string[]
}

export interface AppNotification {
  id: string
  type: "job-alert" | "application"
  title: string
  body: string
  createdAt: string
  read: boolean
  jobId?: string
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("The job API is not configured")
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`Job API request failed (${response.status})`)
  }

  return response.json() as Promise<T>
}

export async function fetchRemoteJobState(userId: string): Promise<RemoteJobState> {
  const encodedUserId = encodeURIComponent(userId)
  const [jobs, state] = await Promise.all([
    request<Job[]>("/api/jobs"),
    request<Omit<RemoteJobState, "jobs">>(`/api/users/${encodedUserId}/state`),
  ])

  return { jobs, ...state }
}

export async function syncRemoteApplication(userId: string, jobId: string): Promise<void> {
  await request(`/api/users/${encodeURIComponent(userId)}/applications`, {
    method: "POST",
    body: JSON.stringify({ jobId }),
  })
}

export async function syncRemoteSavedJob(userId: string, jobId: string, isSaved: boolean): Promise<void> {
  await request(`/api/users/${encodeURIComponent(userId)}/saved${isSaved ? "" : `/${encodeURIComponent(jobId)}`}`, {
    method: isSaved ? "POST" : "DELETE",
    body: isSaved ? JSON.stringify({ jobId }) : undefined,
  })
}

export async function syncRemoteNotificationPreferences(
  userId: string,
  notificationPreferences: NotificationPreferences,
): Promise<Omit<RemoteJobState, "jobs">> {
  return request(`/api/users/${encodeURIComponent(userId)}/settings`, {
    method: "PATCH",
    body: JSON.stringify({ notificationPreferences }),
  })
}

export async function markRemoteNotificationRead(userId: string, notificationId: string): Promise<void> {
  await request(`/api/users/${encodeURIComponent(userId)}/notifications/${encodeURIComponent(notificationId)}`, {
    method: "PATCH",
    body: JSON.stringify({ read: true }),
  })
}

export function isRemoteApiConfigured(): boolean {
  return Boolean(API_BASE_URL)
}
