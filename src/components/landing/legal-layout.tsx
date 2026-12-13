import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteFooter } from "@/components/landing/site-footer"

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#F5F8FD]">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/" aria-label="Kursoha home">
          <img src="/logo.svg" alt="Kursoha" className="h-12 w-auto" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#425066] transition-colors hover:text-[#1170CD]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-20">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F1E38] sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-[#6B7A90]">Last updated: {updated}</p>

        <div className="mt-8 rounded-2xl border border-[#1B2A4A]/8 bg-white p-6 text-[15px] leading-relaxed text-[#425066] shadow-sm sm:p-8 [&_a]:text-[#1170CD] [&_a]:underline [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[#0F1E38] [&_h2:first-child]:mt-0 [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}