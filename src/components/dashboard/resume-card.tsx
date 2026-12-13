"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2, FileText, Trash2 } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

export type ResumeCardData = {
  id: string
  label: string
  dateLabel: string
  matchLevel: string
  applied: boolean
}

const MATCH_PILL: Record<string, string> = {
  "Strong Match": "bg-emerald-100 text-emerald-800",
  "Partial Match": "bg-amber-100 text-amber-800",
  "Limited Match": "bg-red-100 text-red-800",
}

export function ResumeCard({ resume }: { resume: ResumeCardData }) {
  const router = useRouter()
  const supabase = createClient()

  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [removed, setRemoved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function remove() {
    setDeleting(true)
    setError(null)

    // .select() returns the deleted rows, so a blocked delete (0 rows) is detectable.
    const { data, error: err } = await supabase
      .from("resume_versions")
      .delete()
      .eq("id", resume.id)
      .select("id")

    if (err || !data || data.length === 0) {
      console.error("Delete resume failed", err)
      setDeleting(false)
      setConfirming(false)
      setError("Couldn't delete this resume. Please try again.")
      return
    }

    setRemoved(true)
    router.refresh()
  }

  if (removed) return null

  return (
    <li className="flex flex-col rounded-2xl border border-white/70 bg-white/85 shadow-sm backdrop-blur transition hover:border-[#1170CD]/30 hover:shadow-md">
      <Link
        href={`/dashboard/review/${resume.id}`}
        className="flex flex-1 items-start gap-3 rounded-t-2xl p-4 transition-colors hover:bg-[#1170CD]/[0.03]"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1170CD]/10">
          <FileText className="h-5 w-5 text-[#1170CD]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-sm font-semibold text-[#0F1E38]">{resume.label}</span>
          <span className="mt-1 block text-xs text-[#6B7A90]">{resume.dateLabel}</span>
          <span className="mt-2 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                MATCH_PILL[resume.matchLevel] ?? "bg-gray-100 text-gray-700"
              }`}
            >
              {resume.matchLevel}
            </span>
            {resume.applied && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1170CD]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1170CD]">
                <CheckCircle2 className="h-3 w-3" />
                Applied
              </span>
            )}
          </span>
        </span>
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1B2A4A]/8 px-4 py-2.5">
        {error ? <p className="text-xs text-red-600">{error}</p> : <span />}

        {confirming ? (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#425066]">
              {resume.applied ? "Delete? Your application record stays." : "Delete this resume?"}
            </span>
            <button
              type="button"
              onClick={remove}
              disabled={deleting}
              className="rounded-lg bg-red-600 px-2.5 py-1 font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {deleting ? "Deleting…" : "Yes, delete"}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={deleting}
              className="rounded-lg px-2.5 py-1 font-medium text-[#425066] hover:bg-[#1B2A4A]/5"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#6B7A90] transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        )}
      </div>
    </li>
  )
}