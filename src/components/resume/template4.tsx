// src/components/resume/template4.tsx
//
// Template 4 — "Fresh Graduate" layout, matching public/resume-templates/template4.jpg:
// a thin gold top bar, gold section headers, and Education rendered BEFORE
// Experience — the right ordering for an entry-level/new-grad resume where
// school is the strongest credential. Same ResumeData contract as Template 1 —
// optional sections only render when populated.

import type { ResumeData } from "./template1"

const GOLD = "#B9852E"
const INK = "#23272F"
const MUTED = "#6B7280"
const RULE = "#D8DCE6"
const DOT = "#B9852E"

function splitSkills(raw: string): string[] {
  return raw
    .split(/[\n,;•]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h2
        className="text-[13px] font-bold uppercase tracking-wide pb-1.5 mb-2.5"
        style={{ color: GOLD, borderBottom: `1px solid ${RULE}` }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-[14px] leading-snug" style={{ color: INK }}>
          <span aria-hidden className="mt-[1px]" style={{ color: DOT }}>
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function joinMeta(parts: (string | undefined)[], sep = "  •  ") {
  return parts.filter(Boolean).join(sep)
}

export default function Template4({ data }: { data: ResumeData }) {
  const skills = data.skills ? splitSkills(data.skills) : []
  const contactLine = joinMeta([data.location, data.phone, data.email])
  const linksLine = (data.links ?? []).filter(Boolean).join("  •  ")
  const hasStructuredJobs = (data.experience?.length ?? 0) > 0
  const highlights = data.highlights ?? []

  return (
    <div id="resume-sheet" className="w-[8.5in] min-h-[11in] font-sans" style={{ background: "#FBFAF7", color: INK }}>
      <div style={{ height: 8, background: GOLD }} />

      <div className="px-[0.75in] pt-[0.5in] pb-[0.7in]">
        <header>
          <h1 className="text-[30px] font-extrabold uppercase leading-none tracking-tight">
            {data.fullName}
          </h1>
          {data.headline && (
            <p className="text-[14.5px] font-bold uppercase tracking-wide mt-2" style={{ color: GOLD }}>
              {data.headline}
            </p>
          )}
          {data.tagline && (
            <p className="text-[14px] mt-1" style={{ color: MUTED }}>
              {data.tagline}
            </p>
          )}
          {contactLine && (
            <p className="text-[12.5px] mt-2" style={{ color: MUTED }}>
              {contactLine}
            </p>
          )}
          {linksLine && (
            <p className="text-[12.5px] mt-0.5" style={{ color: MUTED }}>
              {linksLine}
            </p>
          )}
          <div className="mt-3" style={{ height: 1, background: RULE }} />
        </header>

        {data.summary?.trim() && (
          <Section title="Career Objective">
            <p className="text-[14.5px] leading-relaxed">{data.summary.trim()}</p>
          </Section>
        )}

        {/* Education before Experience — the right emphasis for a new grad. */}
        {(data.education?.length ?? 0) > 0 && (
          <Section title="Education">
            <div className="space-y-3">
              {data.education!.map((ed, i) => (
                <div key={i}>
                  <h3 className="text-[16px] font-bold leading-tight">
                    {ed.degree}
                    {ed.school ? ` — ${ed.school}` : ""}
                  </h3>
                  {joinMeta([ed.location, ed.year]) && (
                    <p className="text-[13px] mt-0.5" style={{ color: MUTED }}>
                      {joinMeta([ed.location, ed.year])}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {hasStructuredJobs ? (
          <Section title="Experience">
            <div className="space-y-4">
              {data.experience!.map((job, i) => (
                <div key={i}>
                  <p className="text-[15px] font-bold leading-tight">{job.title}</p>
                  <p className="text-[12.5px] mb-1.5" style={{ color: MUTED }}>
                    {joinMeta([job.company, job.location, job.period])}
                  </p>
                  <Bullets items={job.bullets} />
                </div>
              ))}
            </div>
          </Section>
        ) : (
          <>
            {highlights.length > 0 && (
              <Section title="Highlights">
                <Bullets items={highlights} />
              </Section>
            )}
            {data.workHistory?.trim() && (
              <Section title="Experience">
                <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
                  {data.workHistory.trim()}
                </p>
              </Section>
            )}
          </>
        )}

        {skills.length > 0 && (
          <Section title="Skills & Certifications">
            <p className="text-[14px] leading-relaxed">
              {skills.join("  •  ")}
            </p>
            {(data.certifications?.length ?? 0) > 0 && (
              <p className="text-[13px] mt-1" style={{ color: MUTED }}>
                {data.certifications!.join("  •  ")}
              </p>
            )}
          </Section>
        )}

        {skills.length === 0 && (data.certifications?.length ?? 0) > 0 && (
          <Section title="Certifications">
            <ul className="space-y-1">
              {data.certifications!.map((cert, i) => (
                <li key={i} className="flex gap-2.5 text-[14px]" style={{ color: INK }}>
                  <span aria-hidden className="mt-[1px]" style={{ color: DOT }}>
                    •
                  </span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {(data.additional?.length ?? 0) > 0 && (
          <Section title="Additional Details">
            <p className="text-[13.5px]" style={{ color: MUTED }}>
              {data.additional!.join("     •     ")}
            </p>
          </Section>
        )}
      </div>
    </div>
  )
}