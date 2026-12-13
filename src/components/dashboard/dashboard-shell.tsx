"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronDown,
  ClipboardList,
  FilePlus2,
  Home,
  LayoutGrid,
  Menu,
  Puzzle,
  Sparkles,
  UserRound,
  FolderOpen,
  X,
} from "lucide-react"
import { SignOutButton } from "@/components/dashboard/sign-out-button"

const NAV = [
  { label: "Home", href: "/dashboard", icon: Home, exact: true },
  { label: "Tailor a resume", href: "/dashboard/create", icon: FilePlus2 },
  { label: "Applications", href: "/dashboard/history", icon: ClipboardList },
  { href: "/dashboard/resumes", label: "My resumes", icon: FolderOpen },
  { label: "Templates", href: "/dashboard/templates", icon: LayoutGrid },
  { label: "Extension", href: "/dashboard/extension", icon: Puzzle },
  { label: "Profile", href: "/onboarding", icon: UserRound },
]

function initialsOf(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (email[0] ?? "?").toUpperCase()
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col px-4 py-5">
      <Link href="/dashboard" onClick={onNavigate} aria-label="Kursoha home" className="mb-8 block px-2">
        <img src="/logo.svg" alt="Kursoha" className="h-11 w-auto" />
      </Link>

      <nav aria-label="Dashboard" className="flex-1 space-y-1">
        {NAV.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#1170CD]/10 font-semibold text-[#1170CD]"
                  : "text-[#425066] hover:bg-[#1B2A4A]/[0.04] hover:text-[#0F1E38]"
              }`}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#E4ECFD] to-[#EEF0FD] p-4 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
          <Sparkles className="h-5 w-5 text-[#1170CD]" />
        </div>
        <p className="text-sm font-semibold leading-snug text-[#0F1E38]">
          Create your best resume, effortlessly.
        </p>
        <Link
          href="/dashboard/create"
          onClick={onNavigate}
          className="mt-3 inline-block rounded-lg bg-[#1170CD] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F5FB3]"
        >
          Tailor a resume
        </Link>
      </div>
    </div>
  )
}

function UserMenu({ name, email }: { name: string; email: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const firstName = name.trim().split(/\s+/)[0] || email.split("@")[0]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2.5 rounded-full border border-[#1B2A4A]/8 bg-white/90 py-1.5 pl-1.5 pr-3 shadow-sm backdrop-blur transition hover:bg-white"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1170CD] text-xs font-bold text-white">
          {initialsOf(name, email)}
        </span>
        <span className="hidden max-w-[140px] truncate text-sm font-medium text-[#0F1E38] sm:block">
          {firstName}
        </span>
        <ChevronDown className={`h-4 w-4 text-[#6B7A90] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#1B2A4A]/8 bg-white p-2 shadow-xl"
        >
          <div className="border-b border-[#1B2A4A]/8 px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-[#0F1E38]">{name || firstName}</p>
            <p className="truncate text-xs text-[#6B7A90]">{email}</p>
          </div>
          <Link
            href="/onboarding"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#425066] hover:bg-[#1B2A4A]/[0.04]"
          >
            <UserRound className="h-4 w-4" />
            Edit profile
          </Link>
          <div className="rounded-lg px-3 py-2 hover:bg-[#1B2A4A]/[0.04]">
            <SignOutButton />
          </div>
        </div>
      )}
    </div>
  )
}

export function DashboardShell({
  name,
  email,
  children,
}: {
  name: string
  email: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen bg-[#F5F8FD]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#1B2A4A]/8 bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-[#07111f]/50"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-white shadow-2xl">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 rounded-full p-2 text-[#425066] hover:bg-[#1B2A4A]/[0.06]"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[url('/dashboard-bg.webp')] bg-cover bg-fixed bg-center lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full border border-[#1B2A4A]/8 bg-white/90 p-2 text-[#0F1E38] shadow-sm"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/dashboard" aria-label="Kursoha home">
              <img src="/logo.svg" alt="Kursoha" className="h-9 w-auto" />
            </Link>
          </div>
          <div className="hidden lg:block" />
          <UserMenu name={name} email={email} />
        </header>

        <main>{children}</main>
      </div>
    </div>
  )
}