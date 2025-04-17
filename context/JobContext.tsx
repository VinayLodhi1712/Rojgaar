"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

// Define job data types
export interface Job {
  id: string
  title: string
  company: string
  salary: string
  location: string
  companyColor?: string
  description?: string
  requirements?: string[]
  responsibilities?: string[]
  isVeg?: boolean
  status?: string
  interviewDate?: string
  posted?: string
}

// Sample job data from the new job search screen
const JOBS: Job[] = [
  {
    id: "1",
    title: "Construction Worker",
    company: "ABC Construction",
    location: "Mumbai, Maharashtra",
    salary: "₹18,000 - ₹22,000 per month",
    posted: "2 days ago",
    companyColor: "#4CAF50",
    description:
      "ABC Construction is looking for experienced construction workers for various projects in Mumbai. The ideal candidate should have experience in construction work and be able to work in a team environment.",
    requirements: [
      "Previous construction experience preferred",
      "Physical fitness and ability to lift heavy objects",
      "Basic knowledge of construction tools and safety procedures",
      "Ability to follow instructions and work in a team",
    ],
    responsibilities: [
      "Assist in construction activities as directed by supervisors",
      "Handle and transport construction materials",
      "Maintain a clean and safe work environment",
      "Follow safety guidelines and procedures at all times",
    ],
  },
  {
    id: "2",
    title: "Delivery Driver",
    company: "XYZ Logistics",
    location: "Delhi, NCR",
    salary: "₹15,000 - ₹20,000 per month",
    posted: "1 day ago",
    companyColor: "#2196F3",
    description:
      "XYZ Logistics is hiring delivery drivers to join our growing team. As a delivery driver, you will be responsible for delivering packages to customers in a timely and professional manner.",
    requirements: [
      "Valid driving license",
      "Knowledge of Delhi NCR roads",
      "Good communication skills",
      "Own vehicle preferred but not mandatory",
    ],
    responsibilities: [
      "Deliver packages to customers in a timely manner",
      "Verify delivery information and obtain signatures",
      "Maintain delivery records and report any issues",
      "Ensure vehicle is maintained in good condition",
    ],
  },
  {
    id: "3",
    title: "Factory Worker",
    company: "PQR Manufacturing",
    location: "Pune, Maharashtra",
    salary: "₹16,000 - ₹19,000 per month",
    posted: "3 days ago",
    companyColor: "#FF9800",
    description:
      "PQR Manufacturing is looking for factory workers to join our production team. The role involves operating machinery and assembling products according to specifications.",
    requirements: [
      "Previous factory or manufacturing experience preferred",
      "Ability to stand for long periods",
      "Basic understanding of production processes",
      "Attention to detail and quality focus",
    ],
    responsibilities: [
      "Operate machinery according to guidelines",
      "Assemble products as per specifications",
      "Perform quality checks on finished products",
      "Maintain a clean and organized work area",
    ],
  },
  {
    id: "4",
    title: "Security Guard",
    company: "LMN Security Services",
    location: "Bangalore, Karnataka",
    salary: "₹14,000 - ₹17,000 per month",
    posted: "5 days ago",
    companyColor: "#9C27B0",
    description:
      "LMN Security Services is hiring security guards for various locations in Bangalore. The role involves ensuring the safety and security of premises and personnel.",
    requirements: [
      "Previous security experience preferred",
      "Physical fitness and alertness",
      "Good communication skills",
      "Ability to work in shifts",
    ],
    responsibilities: [
      "Monitor and authorize entry and exit of employees and visitors",
      "Patrol assigned areas to ensure safety",
      "Respond to alarms and investigate disturbances",
      "Write daily reports of activities and incidents",
    ],
  },
  {
    id: "5",
    title: "Shop Assistant",
    company: "Retail Chain Store",
    location: "Hyderabad, Telangana",
    salary: "₹15,000 - ₹18,000 per month",
    posted: "2 days ago",
    companyColor: "#E91E63",
    description:
      "Retail Chain Store is looking for shop assistants to join our team in Hyderabad. The role involves assisting customers, managing inventory, and maintaining store appearance.",
    requirements: [
      "Previous retail experience preferred",
      "Good communication and customer service skills",
      "Basic math skills for handling cash",
      "Ability to stand for long periods",
    ],
    responsibilities: [
      "Assist customers with product selection and inquiries",
      "Process sales transactions and handle cash",
      "Stock shelves and maintain store appearance",
      "Help with inventory management and ordering",
    ],
  },
]

// Create the context
interface JobContextType {
  jobs: Job[]
  appliedJobs: Job[]
  scheduledJobs: Job[]
  savedJobs: Job[]
  getJobById: (id: string) => Job | undefined
  applyForJob: (id: string) => void
  saveJob: (id: string) => void
}

const JobContext = createContext<JobContextType | undefined>(undefined)

// Provider component
export function JobProvider({ children }: { children: React.ReactNode }) {
  const [jobs] = useState<Job[]>(JOBS)

  const [appliedJobs, setAppliedJobs] = useState<Job[]>([])
  const [scheduledJobs] = useState<Job[]>([])
  const [savedJobs, setSavedJobs] = useState<Job[]>([])

  // Function to get job by ID
  const getJobById = (id: string): Job | undefined => {
    // First check in all jobs
    const job = jobs.find((job) => job.id === id)
    if (job) return job

    // Then check in applied jobs
    const appliedJob = appliedJobs.find((job) => job.id === id)
    if (appliedJob) return appliedJob

    // Then check in scheduled jobs
    const scheduledJob = scheduledJobs.find((job) => job.id === id)
    if (scheduledJob) return scheduledJob

    // Finally check in saved jobs
    const savedJob = savedJobs.find((job) => job.id === id)
    if (savedJob) return savedJob

    return undefined
  }

  // Function to apply for a job
  const applyForJob = (id: string) => {
    const job = getJobById(id)
    if (job && !appliedJobs.some((j) => j.id === id)) {
      setAppliedJobs([...appliedJobs, { ...job, status: "Applied" }])
    }
  }

  // Function to save a job
  const saveJob = (id: string) => {
    const job = getJobById(id)
    if (job && !savedJobs.some((j) => j.id === id)) {
      setSavedJobs([...savedJobs, job])
    }
  }

  return (
    <JobContext.Provider
      value={{
        jobs,
        appliedJobs,
        scheduledJobs,
        savedJobs,
        getJobById,
        applyForJob,
        saveJob,
      }}
    >
      {children}
    </JobContext.Provider>
  )
}

// Custom hook to use the job context
export function useJobs() {
  const context = useContext(JobContext)
  if (context === undefined) {
    throw new Error("useJobs must be used within a JobProvider")
  }
  return context
}
