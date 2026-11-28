"use client"

import { useState } from "react"
import Link from "next/link"
import { FileText, Loader2, Check, StickyNote } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

const STATUSES = ["applied", "interview", "offer", "rejected", "withdrawn"] as const
type Status = (typeof STATUSES)[number]

const STATUS_STYLES: Record<Status, string> = {
  applied: "bg-[#1170CD]/10 text-[#1170CD]",
  interview: "bg-amber-100 text-amber-800",
  offer: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  withdrawn: "bg-gray-200 text-gray-700",
}

const MATCH_STYLES: Record<string, string> = {
  "Strong Match": "text-emerald-700",
  "Partial Match": "text-amber-700",
  "Limited Match": "text-red-700",
}

export interface ApplicationCardData {
  id: string
  company: string
  job_title: string
  status: string
  notes: string | null
  appliedLabel: string
  resume_version_id: string | null
  match_level: string | null
}

export function ApplicationCard({ app }: { app: ApplicationCardData }) {
  const initialStatus: Status = (STATUSES as readonly string[]).includes(app.status)
    ? (app.status as Status)
    : "applied"

  const [status, setStatus] = useState<Status>(initialStatus)
  const [statusSaving, setStatusSaving] = useState(false)

  const [notes, setNotes] = useState(app.notes ?? "")
  const [draft, setDraft] = useState(app.notes ?? "")
  const [editingNotes, setEditingNotes] = useState(false)
  const [notesSaving, setNotesSaving] = useState(false)

  const [error, setError] = useState<string | null>(null)

  const handleStatusChange = async (next: Status) => {
    const previous = status
    setStatus(next)
    setStatusSaving(true)
    setError(null)

    const supabase = createClient()
    const { error: updateError } = await supabase
      .from("applications")
      .update({ status: next })
      .eq("id", app.id)

    if (updateError) {
      console.error("Status update failed:", updateError)
      setStatus(previous)
      setError("Couldn't update the status. Please try again.")
    }
    setStatusSaving(false)
  }

  const handleSaveNotes = async () => {
    setNotesSaving(true)
    setError(null)

    const supabase = createClient()
    const cleaned = draft.trim()
    const { error: updateError } = await supabase
      .from("applications")
      .update({ notes: cleaned || null })
      .eq("id", app.id)

    if (updateError) {
      console.error("Notes update failed:", updateError)
      setError("Couldn't save your notes. Please try again.")
    } else {
      setNotes(cleaned)
      setDraft(cleaned)
      setEditingNotes(false)
    }
    setNotesSaving(false)
  }

  return (
    <li className="bg-white rounded-2xl border-2 border-[#1B2A4A]/8 shadow-sm p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-[#0F1E38] truncate">{app.job_title}</h2>
          <p className="text-sm text-[#425066] truncate">{app.company}</p>
        </div>

        <div className="shrink-0 flex items-center gap-1.5">
          {statusSaving && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6B7A90]" />}
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value as Status)}
            disabled={statusSaving}
            aria-label="Application status"
            className={`text-xs font-semibold capitalize px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1170CD]/40 disabled:opacity-60 ${STATUS_STYLES[status]}`}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="capitalize text-[#0F1E38] bg-white">
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[#6B7A90]">
          Applied {app.appliedLabel}
          {app.match_level && (
            <>
              {" · "}
              <span className={`font-medium ${MATCH_STYLES[app.match_level] ?? ""}`}>
                {app.match_level}
              </span>
            </>
          )}
        </p>
        {app.resume_version_id ? (
          <Link
            href={`/dashboard/review/${app.resume_version_id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1170CD] hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            View resume
          </Link>
        ) : (
          <span className="text-xs text-[#6B7A90]">Resume deleted</span>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-[#1B2A4A]/8">
        {editingNotes ? (
          <div className="space-y-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={notesSaving}
              rows={3}
              placeholder="Recruiter name, interview date, follow-up reminders..."
              className="w-full border-2 border-[#1B2A4A]/10 rounded-lg p-2.5 text-sm text-[#0F1E38] focus:outline-none focus:border-[#1170CD] disabled:opacity-60"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveNotes}
                disabled={notesSaving}
                className="inline-flex items-center gap-1.5 bg-[#1170CD] hover:bg-[#0F5FB3] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60"
              >
                {notesSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                {notesSaving ? "Saving..." : "Save notes"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(notes)
                  setEditingNotes(false)
                  setError(null)
                }}
                disabled={notesSaving}
                className="text-xs font-medium text-[#425066] hover:text-[#0F1E38] px-2 py-1.5"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-3">
            {notes ? (
              <p className="text-sm text-[#425066] whitespace-pre-wrap leading-relaxed">{notes}</p>
            ) : (
              <p className="text-xs text-[#6B7A90]">No notes yet.</p>
            )}
            <button
              type="button"
              onClick={() => setEditingNotes(true)}
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-[#1170CD] hover:underline"
            >
              <StickyNote className="w-3.5 h-3.5" />
              {notes ? "Edit" : "Add note"}
            </button>
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
    </li>
  )
}