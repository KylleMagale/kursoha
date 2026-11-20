// src/lib/resume-templates.ts
//
// Single source of truth for "which resume templates exist, which are
// actually buildable right now, and what renders them." The landing page
// carousel/Focus Modal, Create, and Review all read from here instead of
// hardcoding a template.

import type { ComponentType } from "react"
import type { ResumeData } from "@/components/resume/template1"

import Template1 from "@/components/resume/template1"
import Template1PDF from "@/components/resume/template1-pdf"
import Template2 from "@/components/resume/template2"
import Template2PDF from "@/components/resume/template2-pdf"
import Template3 from "@/components/resume/template3"
import Template3PDF from "@/components/resume/template3-pdf"
import Template4 from "@/components/resume/template4"
import Template4PDF from "@/components/resume/template4-pdf"

export interface ResumeTemplateMeta {
  id: string
  name: string
  tagline: string
  description: string
  image: string
  tags: string[]
  available: boolean
  Component?: ComponentType<{ data: ResumeData }>
  PDFComponent?: ComponentType<{ data: ResumeData }>
}

export const RESUME_TEMPLATES: ResumeTemplateMeta[] = [
  {
    id: "template1",
    name: "Clean Professional",
    tagline: "Corporate Ready",
    description:
      "A polished traditional layout for finance, HR, administration, operations, and management roles.",
    image: "/resume-templates/template1.jpg",
    tags: ["ATS-Safe", "Corporate", "Traditional Layout"],
    available: true,
    Component: Template1,
    PDFComponent: Template1PDF,
  },
  {
    id: "template2",
    name: "Modern Minimal",
    tagline: "Tech Forward",
    description:
      "A clean, modern format designed to put technical skills, projects, and measurable results first.",
    image: "/resume-templates/template2.jpg",
    tags: ["Tech Roles", "Minimal", "Project-Focused"],
    available: true,
    Component: Template2,
    PDFComponent: Template2PDF,
  },
  {
    id: "template3",
    name: "Global Remote",
    tagline: "Work Without Borders",
    description:
      "Designed for Filipino professionals applying to international remote companies and distributed teams.",
    image: "/resume-templates/template3.jpg",
    tags: ["Remote Ready", "Global Jobs", "Timezone Ready"],
    available: true,
    Component: Template3,
    PDFComponent: Template3PDF,
  },
  {
    id: "template4",
    name: "Fresh Graduate",
    tagline: "First Step",
    description:
      "Education and projects take center stage for graduates and applicants with limited professional experience.",
    image: "/resume-templates/template4.jpg",
    tags: ["Entry-Level", "Fresh Graduate", "Projects First"],
    available: true,
    Component: Template4,
    PDFComponent: Template4PDF,
  },
  {
    id: "template5",
    name: "BPO / Customer Service",
    tagline: "Shift Ready",
    description:
      "Built around customer service metrics, communication skills, availability, and measurable performance.",
    image: "/resume-templates/template5.jpg",
    tags: ["BPO", "CSAT Metrics", "Night Shift"],
    available: false,
  },
  {
    id: "template6",
    name: "Creative Sidebar",
    tagline: "Stand Out",
    description:
      "A distinctive two-column design for marketing, communications, content, and creative professionals.",
    image: "/resume-templates/template6.jpg",
    tags: ["Creative", "Marketing", "Two Column"],
    available: false,
  },
  {
    id: "template7",
    name: "Executive",
    tagline: "Leadership Focused",
    description:
      "A premium executive format emphasizing leadership, business impact, budgets, teams, and strategic results.",
    image: "/resume-templates/template7.jpg",
    tags: ["Executive", "Leadership", "Management"],
    available: false,
  },
  {
    id: "template8",
    name: "Academic / Research",
    tagline: "Evidence Driven",
    description:
      "A structured academic layout for researchers, analysts, university applicants, and technical professionals.",
    image: "/resume-templates/template8.jpg",
    tags: ["Academic", "Research", "Data & Analytics"],
    available: false,
  },
  {
    id: "ats",
    name: "ATS Minimal",
    tagline: "Machine Readable",
    description: "A stripped-down, single-column layout built to pass automated screening first.",
    image: "/resume-templates/ats.jpg",
    tags: ["ATS-Safe", "Minimal"],
    available: false,
  },
]

export const DEFAULT_TEMPLATE_ID = "template1"

/** Exact lookup, no fallback — undefined for unknown/unbuilt ids. Use where you need true availability (e.g. gating a CTA). */
export function findTemplate(id: string | null | undefined): ResumeTemplateMeta | undefined {
  if (!id) return undefined
  return RESUME_TEMPLATES.find((t) => t.id === id)
}

/** Always returns a renderable template — falls back to the default when the id is missing, unknown, or not yet buildable. Use wherever you need an actual Component/PDFComponent (Create, Review). */
export function getTemplate(id: string | null | undefined): ResumeTemplateMeta {
  const found = findTemplate(id)
  if (found?.available) return found
  return RESUME_TEMPLATES.find((t) => t.id === DEFAULT_TEMPLATE_ID)!
}