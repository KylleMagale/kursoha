"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Lock } from "lucide-react"
import { RESUME_TEMPLATES } from "@/lib/resume-templates"

// Picking a template here carries the id into Create via a query param
// (?template=<id>), which create/page.tsx reads and stores on the new
// resume_versions row. Only `available` templates are clickable — the rest
// show a "Coming soon" lock instead of silently rendering Template 1 under
// a different name.
//
// This page is for logged-in users (reached from the dashboard hub) — a
// logged-out visitor browses templates via the landing page carousel
// instead, which carries the pick through login/onboarding first.

export default function TemplatesPage() {
  const router = useRouter()

  const selectTemplate = (id: string) => {
    router.push(`/dashboard/create?template=${id}`)
  }

  return (
    <div className="min-h-screen bg-[#EFF2F9] px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-[#425066] hover:text-[#0F1E38] mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        <h1 className="text-2xl font-semibold text-[#0F1E38] mb-1">Choose a template</h1>
        <p className="text-sm text-[#425066] mb-6">
          Pick the layout you want. You can tailor and download using this template right away —
          more layouts are on the way.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {RESUME_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => t.available && selectTemplate(t.id)}
              disabled={!t.available}
              className={`group relative text-left bg-white rounded-xl border-2 overflow-hidden transition-colors ${
                t.available
                  ? "border-[#1B2A4A]/8 hover:border-[#1170CD]/40 cursor-pointer"
                  : "border-[#1B2A4A]/8 cursor-not-allowed opacity-60"
              }`}
            >
              <div className="relative aspect-[3/4] bg-[#1B2A4A]/[0.04]">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                {!t.available && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 text-xs font-semibold text-[#425066] shadow-sm">
                      <Lock className="w-3 h-3" />
                      Coming soon
                    </span>
                  </div>
                )}
                {t.available && (
                  <div className="absolute inset-0 bg-[#1170CD]/0 group-hover:bg-[#1170CD]/10 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#1170CD] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      Use this template
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-[#0F1E38]">{t.name}</p>
                <p className="text-xs text-[#6B7A90] mt-0.5">{t.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}