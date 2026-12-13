"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Briefcase, Settings, Sparkles } from "lucide-react"

// A code-built copy of the real extension popup (same layout, colors and
// font as popup.html), shown inside a simple browser frame. Sample data only.

function PopupCopy() {
  return (
    <div
      className="w-full max-w-[340px] rounded-[20px] border border-[#1B2A4A]/10 bg-[#EAF1FF] bg-cover bg-center p-3.5 shadow-2xl shadow-[#1170CD]/20"
      style={{ backgroundImage: "url('/dashboard-bg.webp')" }}
    >
      <div className="mb-3 flex items-center justify-between px-0.5">
        <div className="flex items-center gap-2">
          <img src="/icon.png" alt="" className="h-7 w-7 object-contain" />
          <span className="text-[17px] font-bold tracking-tight text-[#0F1E38]">Kursoha</span>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1170CD] shadow-sm">
          <Settings className="h-4 w-4" />
        </span>
      </div>

      <div className="rounded-2xl border border-white/90 bg-white/90 p-3.5 shadow-sm">
        <div className="flex gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E3EEFC] text-[#1170CD]">
            <Briefcase className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7A90]">Job title</div>
            <div className="mt-0.5 text-[14px] font-semibold leading-snug text-[#0F1E38]">
              Customer Support Specialist
            </div>
            <div className="mt-2.5 border-t border-[#1B2A4A]/8 pt-2.5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7A90]">Company</div>
              <div className="mt-0.5 text-[13px] text-[#0F1E38]">Sample Company Inc.</div>
            </div>
            <div className="mt-2.5 border-t border-[#1B2A4A]/8 pt-2.5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7A90]">Location</div>
              <div className="mt-0.5 text-[13px] text-[#0F1E38]">Cebu City, Philippines</div>
            </div>
          </div>
        </div>
        <div className="mt-2.5 border-t border-[#1B2A4A]/8 pt-2.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7A90]">
            Description (1,820 characters · Indeed)
          </div>
          <p className="mt-1 line-clamp-3 text-[12px] leading-relaxed text-[#425066]">
            We are looking for a customer support specialist to handle inbound email and chat,
            resolve tickets within SLA, and document every customer interaction in our help desk.
          </p>
          <span className="mt-1 inline-block text-[11px] font-semibold text-[#1170CD]">Show more</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F5FB3] to-[#2F8CF0] py-2.5 text-sm font-bold text-white shadow-md shadow-[#1170CD]/30">
        <Sparkles className="h-[18px] w-[18px]" />
        Tailor this job
      </div>
    </div>
  )
}

export function ExtensionPopupMockup() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <div className="overflow-hidden rounded-2xl border border-[#1B2A4A]/8 bg-white shadow-xl shadow-[#1170CD]/10">
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-[#1B2A4A]/8 bg-[#F3F6FB] px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1B2A4A]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1B2A4A]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1B2A4A]/15" />
          </div>
          <div className="flex-1 truncate rounded-full bg-white px-3 py-1 text-[11px] text-[#6B7A90]">
            ph.indeed.com/viewjob
          </div>
          <img src="/icon.png" alt="" className="h-5 w-5 object-contain" />
        </div>

        {/* faux job page + popup */}
        <div className="relative min-h-[470px] bg-white">
          <div className="space-y-3 p-5 pr-[45%] sm:pr-[48%]">
            <div className="h-3.5 w-3/4 rounded bg-[#1B2A4A]/10" />
            <div className="h-3 w-1/2 rounded bg-[#1B2A4A]/8" />
            <div className="h-3 w-2/5 rounded bg-[#1B2A4A]/8" />
            <div className="mt-5 space-y-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="h-2.5 rounded bg-[#1B2A4A]/6"
                  style={{ width: `${[95, 88, 92, 70, 90, 85, 60, 92, 75][i]}%` }}
                />
              ))}
            </div>
          </div>
          <div className="absolute inset-y-0 right-3 flex items-start pt-3 sm:right-5">
            <PopupCopy />
          </div>
        </div>
      </div>

      <div className="absolute -top-5 right-0 flex h-14 w-14 items-center justify-center rounded-full border border-[#1B2A4A]/8 bg-white shadow-xl sm:-right-5">
        <img src="/chrome.svg" alt="" className="h-8 w-8" />
      </div>
      <div className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-2xl border border-[#1B2A4A]/8 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1E38] shadow-xl sm:left-8">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1170CD]/10">
          <Sparkles className="h-4 w-4 text-[#1170CD]" />
        </span>
        About 15 seconds to tailor
      </div>
    </motion.div>
  )
}
