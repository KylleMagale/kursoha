"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  Check,
  Copy,
  Download,
  FolderOpen,
  KeyRound,
  Package,
  ToggleRight,
} from "lucide-react"

const ZIP_PATH = "/kursoha-extension.zip"

function CopyChip({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard can be blocked; the text is still visible to copy by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#1B2A4A]/10 bg-[#F3F6FB] px-3 py-1.5 font-mono text-xs text-[#0F1E38] transition-colors hover:bg-[#E7EEF9]"
      aria-label={`Copy ${text}`}
    >
      {text}
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-[#6B7A90]" />
      )}
    </button>
  )
}

const SETUP_STEPS = [
  {
    icon: Download,
    title: "Download the zip",
    body: "Click the download button above. It saves kursoha-extension.zip to your computer.",
  },
  {
    icon: Package,
    title: "Unzip it",
    body: "Right-click the file and choose Extract all. You'll get a folder named kursoha-extension. Keep it somewhere you won't delete.",
  },
  {
    icon: ToggleRight,
    title: "Open Chrome's extensions page",
    body: "Open a new tab, paste the address below, then switch on Developer mode (top right).",
    extra: <CopyChip text="chrome://extensions" />,
  },
  {
    icon: FolderOpen,
    title: "Load it",
    body: "Click Load unpacked and choose the kursoha-extension folder (the one with manifest.json inside). Then pin Kursoha with the puzzle-piece icon.",
  },
  {
    icon: KeyRound,
    title: "Connect your account",
    body: "In Kursoha, open Dashboard → Chrome extension and create a key. Click the Kursoha icon in Chrome, paste the key, and press Save key. You only do this once.",
  },
]

const USE_STEPS = [
  "Open a job posting on Indeed PH.",
  "Click the Kursoha icon, then Tailor this job.",
  "Review your resume, apply on Indeed, then click “I applied — log it”.",
]

export function ExtensionInstallGuide() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div id="install" className="relative mx-auto mt-16 max-w-[1180px] px-6 sm:mt-20 sm:px-7">
      <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-[#1170CD]/5 backdrop-blur sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold tracking-tight text-[#0F1E38] sm:text-3xl">
              Get the extension in about 2 minutes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#425066]">
              Kursoha isn&apos;t on the Chrome Web Store yet, so you add it yourself. It runs on
              ph.indeed.com and talks only to Kursoha.
            </p>
          </div>
          <a
            href={ZIP_PATH}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#1A7BE0] to-[#0F5FB3] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1170CD]/30 transition hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            Download extension (.zip)
          </a>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SETUP_STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative rounded-2xl border border-[#1B2A4A]/8 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1170CD] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <step.icon className="h-5 w-5 text-[#1170CD]" />
              </div>
              <h4 className="text-base font-semibold text-[#0F1E38]">{step.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-[#425066]">{step.body}</p>
              {step.extra}
            </motion.li>
          ))}

          <li className="rounded-2xl border border-[#1170CD]/20 bg-[#1170CD]/[0.06] p-5">
            <h4 className="text-base font-semibold text-[#0F1E38]">Then, every time</h4>
            <ul className="mt-3 space-y-2.5">
              {USE_STEPS.map((text) => (
                <li key={text} className="flex gap-2.5 text-sm leading-relaxed text-[#425066]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1170CD]" />
                  {text}
                </li>
              ))}
            </ul>
          </li>
        </ol>

        <p className="mt-5 text-xs text-[#6B7A90]">
          After unzipping, keep the folder in place: Chrome reads the extension from it. To update
          later, download the new zip, replace the folder, and click the reload icon on the
          extensions page.
        </p>
      </div>
    </div>
  )
}
