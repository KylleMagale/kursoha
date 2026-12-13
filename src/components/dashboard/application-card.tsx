"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, FileText, Pencil, Trash2, X } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

export type ApplicationCardData = {
  id: string
  company: string
  job_title: string
  status: string
  notes: string | null
  appliedLabel: string
  resume_version_id: string | null
  match_level: string | null
}

const STATUSES = ["applied", "interview", "offer", "rejected", "withdrawn"] as const

const STATUS_STYLE: Record<string, string> = {
  applied: "bg-[#1170CD]/10 text-[#1170CD]",
  interview: "bg-amber-100 text-amber-800",
  offer: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  withdrawn: "bg-gray-200 text-gray-700",
}

const MATCH_PILL: Record<string, string> = {
  "Strong Match": "bg-emerald-100 text-emerald-800",
  "Partial Match": "bg-amber-100 text-amber-800",
  "Limited Match": "bg-red-100 text-red-800",
}

export function ApplicationCard({ app }: { app: ApplicationCardData }) {
  const router = useRouter()
  const supabase = createClient()

  const [status, setStatus] = useState(app.status)
  const [notes, setNotes] = useState(app.notes ?? "")
  const [draft, setDraft] = useState(app.notes ?? "")
  const [editing, setEditing] = useState(false)
  const [savingNotes, setSavingNotes] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [removed, setRemoved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function changeStatus(next: string) {
    const previous = status
    setStatus(next)
    setError(null)
    const { error: err } = await supabase.from("applications").update({ status: next }).eq("id", app.id)
    if (err) {
      console.error("Status update failed", err)
      setStatus(previous)
      setError("Couldn't update the status. Please try again.")
    }
  }

  async function saveNotes() {
    setSavingNotes(true)
    setError(null)
    const value = draft.trim()
    const { error: err } = await supabase
      .from("applications")
      .update({ notes: value === "" ? null : value })
      .eq("id", app.id)
    setSavingNotes(false)
    if (err) {
      console.error("Notes update failed", err)
      setError("Couldn't save your notes. Please try again.")
      return
    }
    setNotes(value)
    setEditing(false)
  }

  async function deleteApplication() {
    setDeleting(true)
    setError(null)
    const { error: err } = await supabase.from("applications").delete().eq("id", app.id)
    if (err) {
      console.error("Delete application failed", err)
      setDeleting(false)
      setConfirmingDelete(false)
      setError("Couldn't delete this application. Please try again.")
      return
    }
    setRemoved(true)
    router.refresh()
  }

  if (removed) return null

  return (
    <li className="rounded-2xl border border-white/70 bg-white/85 p-4 shadow-sm backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-[#0F1E38]">{app.job_title}</p>
          <p className="truncate text-sm text-[#425066]">{app.company}</p>
          <p className="mt-0.5 text-xs text-[#6B7A90]">Applied {app.appliedLabel}</p>
        </div>
        <select
          value={status}
          onChange={(e) => changeStatus(e.target.value)}
          aria-label="Application status"
          className={`shrink-0 cursor-pointer rounded-full border-0 px-3 py-1 text-xs font-semibold capitalize outline-none focus:ring-2 focus:ring-[#1170CD]/40 ${
            STATUS_STYLE[status] ?? STATUS_STYLE.applied
          }`}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s} className="bg-white text-[#0F1E38]">
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3">
        {editing ? (
          <div>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              maxLength={1000}
              placeholder="Interview date, recruiter name, follow-ups…"
              className="w-full rounded-lg border border-[#1B2A4A]/15 bg-white p-2.5 text-sm text-[#0F1E38] outline-none focus:border-[#1170CD] focus:ring-2 focus:ring-[#1170CD]/20"
            />
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={saveNotes}
                disabled={savingNotes}
                className="inline-flex items-center gap-1 rounded-lg bg-[#1170CD] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F5FB3] disabled:opacity-60"
              >
                <Check className="h-3.5 w-3.5" />
                {savingNotes ? "Saving…" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(notes)
                  setEditing(false)
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-[#425066] hover:bg-[#1B2A4A]/5"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraft(notes)
              setEditing(true)
            }}
            className="group flex w-full items-start gap-2 rounded-lg bg-[#1B2A4A]/[0.03] p-2.5 text-left text-sm transition-colors hover:bg-[#1B2A4A]/[0.06]"
          >
            <Pencil className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7A90]" />
            <span className={notes ? "whitespace-pre-wrap text-[#0F1E38]" : "text-[#6B7A90]"}>
              {notes || "Add a note"}
            </span>
          </button>
        )}
      </div>

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1B2A4A]/8 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          {app.resume_version_id && (
            <Link
              href={`/dashboard/review/${app.resume_version_id}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1170CD] hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              View resume
            </Link>
          )}
          {app.match_level && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                MATCH_PILL[app.match_level] ?? "bg-gray-100 text-gray-700"
              }`}
            >
              {app.match_level}
            </span>
          )}
        </div>

        {confirmingDelete ? (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#425066]">Delete this application?</span>
            <button
              type="button"
              onClick={deleteApplication}
              disabled={deleting}
              className="rounded-lg bg-red-600 px-2.5 py-1 font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {deleting ? "Deleting…" : "Yes, delete"}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              disabled={deleting}
              className="rounded-lg px-2.5 py-1 font-medium text-[#425066] hover:bg-[#1B2A4A]/5"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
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