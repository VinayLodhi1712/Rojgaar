const http = require("node:http")
const { readFile, writeFile } = require("node:fs/promises")
const path = require("node:path")

const PORT = Number(process.env.PORT || 4000)
const DATA_FILE = path.join(__dirname, "data.json")
const DEFAULT_NOTIFICATION_PREFERENCES = {
  jobAlertsEnabled: true,
  applicationUpdatesEnabled: true,
  preferredCategories: ["Delivery", "Retail"],
}

const jobs = [
  { id: "job-101", title: "Delivery Partner", company: "SwiftCart Logistics", location: "Andheri East, Mumbai", salary: "₹22,000 - ₹32,000 / month", category: "Delivery", employmentType: "Full-time", posted: "Today", companyColor: "#E46A48", description: "Deliver orders across your preferred local area with flexible shift options and weekly earnings support.", experience: "Entry level", requirements: ["Android smartphone", "Valid driving licence", "Friendly customer communication"], responsibilities: ["Deliver orders safely and on time", "Keep customers updated", "Follow local road safety rules"], tags: ["Weekly pay", "Flexible shifts", "No degree required"] },
  { id: "job-102", title: "Store Associate", company: "Everyday Market", location: "Koramangala, Bengaluru", salary: "₹18,000 - ₹24,000 / month", category: "Retail", employmentType: "Full-time", posted: "2 hours ago", companyColor: "#397A68", description: "Help shoppers find what they need and keep a neighborhood store running smoothly.", experience: "0-1 years", requirements: ["Comfortable speaking with customers", "Basic reading and number skills", "Available for rotating shifts"], responsibilities: ["Assist customers on the shop floor", "Restock shelves and check labels", "Support checkout during busy periods"], tags: ["Training provided", "Staff meals", "Day shifts"] },
  { id: "job-103", title: "Warehouse Packer", company: "Northstar Supply Co.", location: "Bhiwandi, Thane", salary: "₹16,500 - ₹21,000 / month", category: "Warehouse", employmentType: "Full-time", posted: "Yesterday", companyColor: "#C68A32", description: "Prepare online orders for dispatch in a clean, organized warehouse with a supportive floor team.", experience: "Entry level", requirements: ["Able to stand for a shift", "Attention to detail", "No previous warehouse experience needed"], responsibilities: ["Pick and pack customer orders", "Check items against order slips", "Keep your station organized"], tags: ["Overtime available", "Transport support", "No degree required"] },
  { id: "job-104", title: "Customer Support Executive", company: "Mitra Services", location: "Jaipur, Rajasthan", salary: "₹20,000 - ₹28,000 / month", category: "Customer service", employmentType: "Full-time", posted: "Yesterday", companyColor: "#6479A6", description: "Help customers solve everyday account and order questions over phone and chat.", experience: "0-2 years", requirements: ["Clear Hindi communication", "Basic computer skills", "Patient problem-solving approach"], responsibilities: ["Answer customer questions", "Record issues accurately", "Follow up until a request is resolved"], tags: ["Paid training", "In-office", "Growth path"] },
  { id: "job-105", title: "Construction Site Assistant", company: "BuildWell Projects", location: "Hinjewadi, Pune", salary: "₹19,000 - ₹26,000 / month", category: "Construction", employmentType: "Contract", posted: "3 days ago", companyColor: "#4E866E", description: "Support a residential build team with material handling and daily site preparation.", experience: "1+ years", requirements: ["Previous site experience preferred", "Safety-first mindset", "Able to work outdoors"], responsibilities: ["Prepare materials for the crew", "Keep walkways clear", "Use protective equipment as instructed"], tags: ["Weekly pay", "Safety equipment", "Day shifts"] },
  { id: "job-106", title: "Kitchen Assistant", company: "Pepper & Grain Cafe", location: "Indiranagar, Bengaluru", salary: "₹17,000 - ₹23,000 / month", category: "Hospitality", employmentType: "Full-time", posted: "4 days ago", companyColor: "#B85E63", description: "Join a small kitchen team preparing fresh meals for dine-in and takeaway guests.", experience: "Entry level", requirements: ["Interest in food preparation", "Able to work weekends", "Clean and reliable work habits"], responsibilities: ["Prepare ingredients", "Keep kitchen surfaces clean", "Support chefs during service"], tags: ["Meals included", "Training provided", "Tips"] },
  { id: "job-107", title: "Field Sales Representative", company: "BrightHome Energy", location: "Lucknow, Uttar Pradesh", salary: "₹21,000 - ₹35,000 / month", category: "Sales", employmentType: "Full-time", posted: "5 days ago", companyColor: "#6E8D47", description: "Introduce practical home energy products to local customers and help them choose a suitable option.", experience: "0-2 years", requirements: ["Confident conversation skills", "Comfortable traveling locally", "Smartphone access"], responsibilities: ["Meet customers in your assigned area", "Explain product options clearly", "Track leads and follow-ups"], tags: ["Travel allowance", "Incentives", "Training provided"] },
  { id: "job-108", title: "Office Support Assistant", company: "Cedar Health Network", location: "Salt Lake, Kolkata", salary: "₹18,000 - ₹25,000 / month", category: "Office support", employmentType: "Full-time", posted: "1 week ago", companyColor: "#538B8B", description: "Keep a busy clinic reception organized and make visitors feel welcome.", experience: "0-1 years", requirements: ["Polite communication", "Basic computer and typing skills", "Reliable attendance"], responsibilities: ["Welcome visitors", "Organize appointment records", "Assist the front desk team"], tags: ["Fixed hours", "Paid leave", "Training provided"] },
]

async function readDatabase() {
  try {
    return JSON.parse(await readFile(DATA_FILE, "utf8"))
  } catch (error) {
    if (error.code !== "ENOENT") throw error
    return { users: {} }
  }
}

async function saveDatabase(database) {
  await writeFile(DATA_FILE, `${JSON.stringify(database, null, 2)}\n`, "utf8")
}

function addMatchingJobAlerts(user) {
  if (!user.notificationPreferences.jobAlertsEnabled) return false

  const existingIds = new Set(user.notifications.map((notification) => notification.id))
  let changed = false
  for (const job of jobs) {
    if (!user.notificationPreferences.preferredCategories.includes(job.category)) continue

    const id = `job-alert-${job.id}`
    if (existingIds.has(id)) continue
    user.notifications.unshift({
      id,
      type: "job-alert",
      title: `New ${job.category.toLowerCase()} role`,
      body: `${job.title} at ${job.company} in ${job.location}.`,
      createdAt: new Date().toISOString(),
      read: false,
      jobId: job.id,
    })
    changed = true
  }
  return changed
}

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" })
  response.end(JSON.stringify(value))
}

async function readBody(request) {
  let body = ""
  for await (const chunk of request) {
    body += chunk
    if (body.length > 1024 * 1024) throw new Error("Request body too large")
  }
  return body ? JSON.parse(body) : {}
}

const server = http.createServer(async (request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*")
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
  response.setHeader("Access-Control-Allow-Headers", "Content-Type")

  if (request.method === "OPTIONS") {
    response.writeHead(204)
    response.end()
    return
  }

  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`)
  const route = url.pathname.match(/^\/api\/users\/([^/]+)(?:\/(state|applications|saved|settings|notifications)(?:\/([^/]+))?)?$/)

  try {
    if (request.method === "GET" && url.pathname === "/api/health") {
      sendJson(response, 200, { status: "ok", service: "rojgaar-api" })
      return
    }

    if (request.method === "GET" && url.pathname === "/api/jobs") {
      sendJson(response, 200, jobs)
      return
    }

    if (!route) {
      sendJson(response, 404, { error: "Route not found" })
      return
    }

    const userId = decodeURIComponent(route[1])
    const resource = route[2]
    const jobIdFromPath = route[3] ? decodeURIComponent(route[3]) : undefined
    if (!userId || userId.length > 120 || !resource) {
      sendJson(response, 400, { error: "Invalid user or resource" })
      return
    }

    const database = await readDatabase()
    const storedUser = database.users[userId] || {}
    const user = {
      savedJobIds: [],
      appliedJobIds: [],
      notifications: [],
      ...storedUser,
      notificationPreferences: {
        ...DEFAULT_NOTIFICATION_PREFERENCES,
        ...storedUser.notificationPreferences,
      },
    }

    if (request.method === "GET" && (resource === "state" || resource === "notifications")) {
      addMatchingJobAlerts(user)
      database.users[userId] = user
      await saveDatabase(database)
      sendJson(response, 200, resource === "state" ? user : user.notifications)
      return
    }

    if (resource === "settings" && request.method === "PATCH") {
      const { notificationPreferences } = await readBody(request)
      if (
        !notificationPreferences ||
        typeof notificationPreferences.jobAlertsEnabled !== "boolean" ||
        typeof notificationPreferences.applicationUpdatesEnabled !== "boolean" ||
        !Array.isArray(notificationPreferences.preferredCategories) ||
        notificationPreferences.preferredCategories.some((category) => !jobs.some((job) => job.category === category))
      ) {
        sendJson(response, 400, { error: "Invalid notification preferences" })
        return
      }
      user.notificationPreferences = {
        jobAlertsEnabled: notificationPreferences.jobAlertsEnabled,
        applicationUpdatesEnabled: notificationPreferences.applicationUpdatesEnabled,
        preferredCategories: [...new Set(notificationPreferences.preferredCategories)],
      }
      addMatchingJobAlerts(user)
    } else if (resource === "applications" && request.method === "POST") {
      const { jobId } = await readBody(request)
      const job = jobs.find((item) => item.id === jobId)
      if (!job) {
        sendJson(response, 404, { error: "Job not found" })
        return
      }
      if (!user.appliedJobIds.includes(jobId)) user.appliedJobIds.push(jobId)
      if (user.notificationPreferences.applicationUpdatesEnabled) {
        const id = `application-${jobId}`
        if (!user.notifications.some((notification) => notification.id === id)) {
          user.notifications.unshift({
            id,
            type: "application",
            title: "Application received",
            body: `Your application for ${job.title} at ${job.company} has been recorded.`,
            createdAt: new Date().toISOString(),
            read: false,
            jobId,
          })
        }
      }
    } else if (resource === "notifications" && request.method === "PATCH" && jobIdFromPath) {
      const notification = user.notifications.find((item) => item.id === jobIdFromPath)
      if (!notification) {
        sendJson(response, 404, { error: "Notification not found" })
        return
      }
      notification.read = true
    } else if (resource === "applications" && request.method === "POST") {
      const { jobId } = await readBody(request)
      if (!jobs.some((job) => job.id === jobId)) {
        sendJson(response, 404, { error: "Job not found" })
        return
      }
      if (!user.appliedJobIds.includes(jobId)) user.appliedJobIds.push(jobId)
    } else if (resource === "saved" && request.method === "POST") {
      const { jobId } = await readBody(request)
      if (!jobs.some((job) => job.id === jobId)) {
        sendJson(response, 404, { error: "Job not found" })
        return
      }
      if (!user.savedJobIds.includes(jobId)) user.savedJobIds.push(jobId)
    } else if (resource === "saved" && request.method === "DELETE" && jobIdFromPath) {
      user.savedJobIds = user.savedJobIds.filter((id) => id !== jobIdFromPath)
    } else {
      sendJson(response, 405, { error: "Method not allowed" })
      return
    }

    database.users[userId] = user
    await saveDatabase(database)
    sendJson(response, 200, user)
  } catch (error) {
    const status = error instanceof SyntaxError ? 400 : 500
    sendJson(response, status, { error: status === 400 ? "Invalid JSON body" : "Unexpected server error" })
  }
})

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Rojgaar API listening on http://localhost:${PORT}`)
})
