"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Lock } from "lucide-react"
import { RESUME_TEMPLATES } from "@/lib/resume-templates"
import { PageHeader } from "@/components/dashboard/page-header"

// Picking a template carries its id into Create via ?template=<id>.
// Only `available` templates are clickable; the rest show "Coming soon".

export default function TemplatesPage() {
  const router = useRouter()

  const selectTemplate = (id: string) => {
    router.push(`/dashboard/create?template=${id}`)
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-8">
      <PageHeader
        title="Choose a template"
        description="Pick the layout you want, then tailor and download with it right away. More layouts are on the way."
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {RESUME_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => t.available && selectTemplate(t.id)}
            disabled={!t.available}
            className={`group relative overflow-hidden rounded-2xl border border-[#1B2A4A]/8 bg-white/90 text-left shadow-sm transition ${
              t.available
                ? "cursor-pointer hover:-translate-y-1 hover:border-[#1170CD]/40 hover:shadow-lg"
                : "cursor-not-allowed opacity-70"
            }`}
          >
            <div className="relative aspect-[3/4] bg-[#1B2A4A]/[0.04]">
              <Image
                src={t.image}
                alt={t.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
              {!t.available && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#425066] shadow-sm">
                    <Lock className="h-3 w-3" />
                    Coming soon
                  </span>
                </div>
              )}
              {t.available && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#1170CD]/0 transition-colors group-hover:bg-[#1170CD]/10">
                  <span className="rounded-full bg-[#1170CD] px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Use this template
                  </span>
                </div>
              )}
            </div>
            <div className="p-3.5">
              <p className="text-sm font-semibold text-[#0F1E38]">{t.name}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-[#6B7A90]">{t.description}</p>
              {t.tags && t.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {t.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#1170CD]/8 px-2 py-0.5 text-[11px] font-medium text-[#1170CD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}