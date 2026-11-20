// src/lib/sample-resume-data.ts
//
// Placeholder ResumeData used only to render a live template preview in the
// landing page's preview modal, where there's no real user profile yet.
// Mirrors the content of the template1.jpg card so both views match.

import type { ResumeData } from "@/components/resume/template1"

export const SAMPLE_RESUME_DATA: ResumeData = {
  fullName: "Maria Santos",
  headline: "Business Operations Specialist",
  tagline: "Organized. Reliable. Results-focused.",
  location: "Cebu City, Philippines",
  phone: "+63 917 555 0148",
  email: "maria.santos@email.com",
  links: ["linkedin.com/in/mariasantos", "github.com/mariasantos"],
  summary:
    "Business operations professional with 5+ years of experience supporting finance, HR, and administrative teams across Philippine companies. Known for process improvement, accurate reporting, and dependable stakeholder support.",
  skills:
    "Operations Management, Process Improvement, Reporting & Analytics, Vendor Coordination, Microsoft 365, Team Support",
  experience: [
    {
      title: "Operations Specialist",
      company: "Pacifica Business Services",
      location: "Cebu City, Philippines",
      period: "2021 — Present",
      bullets: [
        "Coordinated daily administrative workflows for a 40-person operations team and maintained 99% on-time completion.",
        "Built weekly KPI reports that reduced manual reporting time by 30% and improved visibility for department leaders.",
        "Managed vendor requests, purchase documentation, and internal service tickets with consistent SLA compliance.",
      ],
    },
    {
      title: "Administrative Assistant",
      company: "Visayas Trading Co.",
      location: "Cebu City, Philippines",
      period: "2019 — 2021",
      bullets: [
        "Maintained records, calendars, invoices, and customer documentation for a busy regional office.",
        "Supported onboarding and prepared standardized documents used by HR and finance teams.",
      ],
    },
  ],
  education: [
    {
      degree: "BS Business Administration",
      school: "University of Cebu",
      location: "Cebu City, Philippines",
      year: "2019",
    },
  ],
  additional: ["Citizenship: Filipino", "Languages: English, Filipino, Cebuano"],
}