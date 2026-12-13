import Link from "next/link"
import { Heart } from "lucide-react"

const productLinks = [
  { label: "Templates", href: "/#templates" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Extension", href: "/#extension" },
]

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
]

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-4 text-sm font-semibold text-white">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-white/65 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative bg-[#0B1B3A] text-white">
      {/* Wavy top edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-[79px] h-[80px] w-full text-[#0B1B3A]"
        fill="currentColor"
      >
        <path d="M0 44C220 84 430 8 720 30c250 19 470 62 720-14V80H0Z" />
      </svg>

      {/* Background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[8%] -top-[30%] h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-[#3D6FE0]/30 to-transparent" />
        <div className="absolute -bottom-[330px] left-[42%] h-[620px] w-[620px] rounded-full bg-gradient-to-b from-[#2A5BE0]/40 via-[#1D4ED8]/85 to-[#1D4ED8]" />
        <div className="absolute -bottom-[270px] -right-[120px] h-[460px] w-[460px] rounded-full bg-gradient-to-b from-[#2552C8]/20 via-[#2552C8]/50 to-[#2552C8]/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px] px-6 pb-8 pt-14 sm:px-7">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Kursoha home" className="inline-block">
              <img src="/logo.svg" alt="Kursoha" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-white/65">
              Resume maker with a twist. Create. Apply. Get hired.
            </p>
          </div>
          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kursoha. Built for job seekers.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="Made withh-3.5 w-3.5 fill-red-400 text-red-400" /> in the Philippines
          </p>
        </div>
      </div>
    </footer>
  )
}