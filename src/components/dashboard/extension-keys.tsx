"use client"

import { useState } from "react"
import { Copy, Check, Loader2, Trash2, KeyRound, AlertTriangle } from "lucide-react"
import { createClient } from "@/utils/supabase/client"

export interface KeyRow {
  id: string
  label: string
  key_prefix: string
  createdLabel: string
  lastUsedLabel: string
}

function formatDate(value: string | null) {
  if (!value) return "Never"
  return new Date(value).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })
}

export function ExtensionKeys({ initialKeys }: { initialKeys: KeyRow[] }) {
  const [keys, setKeys] = useState<KeyRow[]>(initialKeys)
  const [label, setLabel] = useState("")
  const [creating, setCreating] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [revokingId, setRevokingId] = useState<string | null>(null)

  const handleCreate = async () => {
    setCreating(true)
    setError(null)
    setCopied(false)
    try {
      const res = await fetch("/api/extension/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label: label.trim() || "My browser" }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Couldn't create a key.")
        return
      }
      setNewKey(data.key)
      setLabel("")
      setKeys((prev) => [
        {
          id: data.record.id,
          label: data.record.label,
          key_prefix: data.record.key_prefix,
          createdLabel: formatDate(data.record.created_at),
          lastUsedLabel: "Never",
        },
        ...prev,
      ])
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setCreating(false)
    }
  }

  const handleCopy = async () => {
    if (!newKey) return
    try {
      await navigator.clipboard.writeText(newKey)
      setCopied(true)
    } catch {
      setError("Couldn't copy automatically. Select the key and copy it by hand.")
    }
  }

  const handleRevoke = async (id: string) => {
    if (!window.confirm("Revoke this key? The extension using it will stop working.")) return
    setRevokingId(id)
    setError(null)
    const supabase = createClient()
    const { error: deleteError } = await supabase.from("extension_keys").delete().eq("id", id)
    if (deleteError) {
      console.error("Revoke failed:", deleteError)
      setError("Couldn't revoke the key. Please try again.")
    } else {
      setKeys((prev) => prev.filter((k) => k.id !== id))
    }
    setRevokingId(null)
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border-2 border-[#1B2A4A]/8 shadow-sm p-6">
        <h2 className="text-base font-semibold text-[#0F1E38] mb-1">Create a key</h2>
        <p className="text-sm text-[#425066] mb-4">
          Give it a name so you can tell your browsers apart, then paste the key into the Kursoha
          extension.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            disabled={creating}
            maxLength={40}
            placeholder="e.g. Home laptop"
            className="flex-1 border-2 border-[#1B2A4A]/10 rounded-lg px-3 py-2 text-sm text-[#0F1E38] focus:outline-none focus:border-[#1170CD] disabled:opacity-60"
          />
          <button
            type="button"
            onClick={handleCreate}
            disabled={creating}
            className="inline-flex items-center justify-center gap-2 bg-[#1170CD] hover:bg-[#0F5FB3] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
          >
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
            {creating ? "Creating..." : "Create key"}
          </button>
        </div>
        {error && <p className="text-sm text-red-500 mt-3">{error}</p>}
      </div>

      {newKey && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
          <div className="flex items-start gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 leading-relaxed">
              Copy this key now. For your safety it&apos;s shown <strong>only once</strong>. Treat it
              like a password and don&apos;t share it.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <code className="flex-1 bg-white border border-amber-200 rounded-lg px-3 py-2 text-xs text-[#0F1E38] break-all select-all">
              {newKey}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 bg-[#0F1E38] hover:bg-[#1B2A4A] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border-2 border-[#1B2A4A]/8 shadow-sm p-6">
        <h2 className="text-base font-semibold text-[#0F1E38] mb-3">Your keys</h2>
        {keys.length === 0 ? (
          <p className="text-sm text-[#6B7A90]">No keys yet.</p>
        ) : (
          <ul className="divide-y divide-[#1B2A4A]/8">
            {keys.map((k) => (
              <li key={k.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0F1E38] truncate">{k.label}</p>
                  <p className="text-xs text-[#6B7A90]">
                    <code>{k.key_prefix}…</code> · Created {k.createdLabel} · Last used {k.lastUsedLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRevoke(k.id)}
                  disabled={revokingId === k.id}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:text-red-700 disabled:opacity-60"
                >
                  {revokingId === k.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                  Revoke
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}