import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { JOBS, type Job } from "../lib/job-data"
import {
  fetchRemoteJobState,
  isRemoteApiConfigured,
  markRemoteNotificationRead,
  syncRemoteApplication,
  syncRemoteNotificationPreferences,
  syncRemoteSavedJob,
  type AppNotification,
  type NotificationPreferences,
} from "../lib/job-api"

const STORAGE_KEY = "rojgaar:job-state:v1"
const USER_KEY = "rojgaar:demo-user:v1"

interface JobState {
  savedJobIds: string[]
  appliedJobIds: string[]
  notificationPreferences: NotificationPreferences
  notifications: AppNotification[]
}

const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  jobAlertsEnabled: true,
  applicationUpdatesEnabled: true,
  preferredCategories: ["Delivery", "Retail"],
}

interface JobContextValue {
  jobs: Job[]
  appliedJobs: Job[]
  scheduledJobs: Job[]
  savedJobs: Job[]
  notifications: AppNotification[]
  unreadNotificationCount: number
  notificationPreferences: NotificationPreferences
  isReady: boolean
  getJobById: (id: string) => Job | undefined
  isSaved: (id: string) => boolean
  hasApplied: (id: string) => boolean
  applyForJob: (id: string) => void
  saveJob: (id: string) => void
  updateNotificationPreferences: (preferences: NotificationPreferences) => void
  markNotificationRead: (id: string) => void
}

const JobContext = createContext<JobContextValue | undefined>(undefined)

function uniqueIds(ids: string[]): string[] {
  return [...new Set(ids)]
}

function mergeNotifications(...lists: AppNotification[][]): AppNotification[] {
  const notifications = new Map<string, AppNotification>()
  for (const list of lists) {
    for (const notification of list) notifications.set(notification.id, notification)
  }
  return [...notifications.values()].sort((left, right) => right.createdAt.localeCompare(left.createdAt))
}

export function JobProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(JOBS)
  const [jobState, setJobState] = useState<JobState>({
    savedJobIds: [],
    appliedJobIds: [],
    notificationPreferences: DEFAULT_NOTIFICATION_PREFERENCES,
    notifications: [],
  })
  const [userId, setUserId] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    let active = true

    const hydrate = async () => {
      try {
        const [storedState, storedUserId] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(USER_KEY),
        ])
        const parsedState = storedState ? JSON.parse(storedState) as Partial<JobState> : {}
        const localState: JobState = {
          savedJobIds: parsedState.savedJobIds ?? [],
          appliedJobIds: parsedState.appliedJobIds ?? [],
          notificationPreferences: {
            ...DEFAULT_NOTIFICATION_PREFERENCES,
            ...parsedState.notificationPreferences,
          },
          notifications: parsedState.notifications ?? [],
        }
        const nextUserId = storedUserId ?? `demo-${Math.random().toString(36).slice(2, 10)}`

        if (!storedUserId) await AsyncStorage.setItem(USER_KEY, nextUserId)

        let nextJobs = JOBS
        let nextState = localState
        if (isRemoteApiConfigured()) {
          try {
            const remoteState = await fetchRemoteJobState(nextUserId)
            nextJobs = remoteState.jobs.length ? remoteState.jobs : JOBS
            nextState = {
              savedJobIds: uniqueIds([...localState.savedJobIds, ...remoteState.savedJobIds]),
              appliedJobIds: uniqueIds([...localState.appliedJobIds, ...remoteState.appliedJobIds]),
              notificationPreferences: {
                ...DEFAULT_NOTIFICATION_PREFERENCES,
                ...remoteState.notificationPreferences,
                ...localState.notificationPreferences,
              },
              notifications: mergeNotifications(remoteState.notifications ?? [], localState.notifications),
            }
          } catch (error) {
            console.warn("Using local job data because the API is unavailable.", error)
          }
        }

        if (!active) return
        setUserId(nextUserId)
        setJobs(nextJobs)
        setJobState(nextState)
      } catch (error) {
        console.warn("Could not load saved job data.", error)
      } finally {
        if (active) setIsReady(true)
      }
    }

    void hydrate()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!isReady) return
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(jobState)).catch((error) => {
      console.warn("Could not save job data.", error)
    })
  }, [isReady, jobState])

  const getJobById = (id: string) => jobs.find((job) => job.id === id)
  const isSaved = (id: string) => jobState.savedJobIds.includes(id)
  const hasApplied = (id: string) => jobState.appliedJobIds.includes(id)

  const applyForJob = (id: string) => {
    const job = getJobById(id)
    if (!job || hasApplied(id)) return
    setJobState((current) => {
      const notification: AppNotification = {
        id: `application-${id}`,
        type: "application",
        title: "Application received",
        body: `Your application for ${job.title} at ${job.company} has been recorded.`,
        createdAt: new Date().toISOString(),
        read: false,
      }
      return {
        ...current,
        appliedJobIds: uniqueIds([...current.appliedJobIds, id]),
        notifications: current.notificationPreferences.applicationUpdatesEnabled
          ? mergeNotifications(current.notifications, [notification])
          : current.notifications,
      }
    })
    if (userId && isRemoteApiConfigured()) {
      void syncRemoteApplication(userId, id).catch(() => undefined)
    }
  }

  const saveJob = (id: string) => {
    if (!getJobById(id)) return
    const shouldSave = !isSaved(id)
    setJobState((current) => ({
      ...current,
      savedJobIds: shouldSave
        ? uniqueIds([...current.savedJobIds, id])
        : current.savedJobIds.filter((savedId) => savedId !== id),
    }))
    if (userId && isRemoteApiConfigured()) {
      void syncRemoteSavedJob(userId, id, shouldSave).catch(() => undefined)
    }
  }

  const updateNotificationPreferences = (preferences: NotificationPreferences) => {
    const normalizedPreferences = {
      ...preferences,
      preferredCategories: uniqueIds(preferences.preferredCategories),
    }
    setJobState((current) => ({ ...current, notificationPreferences: normalizedPreferences }))
    if (userId && isRemoteApiConfigured()) {
      void syncRemoteNotificationPreferences(userId, normalizedPreferences)
        .then((remoteState) => {
          setJobState((current) => ({
            ...current,
            notifications: mergeNotifications(current.notifications, remoteState.notifications ?? []),
          }))
        })
        .catch(() => undefined)
    }
  }

  const markNotificationRead = (id: string) => {
    setJobState((current) => ({
      ...current,
      notifications: current.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    }))
    if (userId && isRemoteApiConfigured()) {
      void markRemoteNotificationRead(userId, id).catch(() => undefined)
    }
  }

  const value = useMemo<JobContextValue>(() => ({
    jobs,
    appliedJobs: jobs.filter((job) => jobState.appliedJobIds.includes(job.id)),
    scheduledJobs: [],
    savedJobs: jobs.filter((job) => jobState.savedJobIds.includes(job.id)),
    notifications: jobState.notifications,
    unreadNotificationCount: jobState.notifications.filter((notification) => !notification.read).length,
    notificationPreferences: jobState.notificationPreferences,
    isReady,
    getJobById,
    isSaved,
    hasApplied,
    applyForJob,
    saveJob,
    updateNotificationPreferences,
    markNotificationRead,
  }), [jobs, jobState, isReady, userId])

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>
}

export function useJobs() {
  const context = useContext(JobContext)
  if (!context) throw new Error("useJobs must be used within a JobProvider")
  return context
}