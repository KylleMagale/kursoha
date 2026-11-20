// src/components/resume/template2.tsx
//
// Template 2 — "Modern Tech" layout, matching public/resume-templates/template2.jpg:
// left-aligned bold name, blue accent rule and section headers, tight single-column
// body. Same ResumeData contract as Template 1 — optional sections only render
// when populated, ATS-safe (real text, no tables/icons/images).

import type { ResumeData } from "./template1"

const BLUE = "#1170CD"
const INK = "#15181F"
const MUTED = "#6B7280"
const RULE = "#D8DCE6"
const DOT = "#1170CD"

function splitSkills(raw: string): string[] {
  return raw
    .split(/[\n,;•]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <div className="flex items-center gap-3 mb-2.5">
        <h2
          className="text-[13px] font-bold uppercase tracking-wide shrink-0"
          style={{ color: BLUE }}
        >
          {title}
        </h2>
        <div className="h-px flex-1" style={{ background: RULE }} />
      </div>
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

export default function Template2({ data }: { data: ResumeData }) {
  const skills = data.skills ? splitSkills(data.skills) : []
  const contactLine = joinMeta([data.location, data.phone, data.email], "  |  ")
  const linksLine = (data.links ?? []).filter(Boolean).join("  |  ")
  const hasStructuredJobs = (data.experience?.length ?? 0) > 0
  const highlights = data.highlights ?? []

  return (
    <div
      id="resume-sheet"
      className="w-[8.5in] min-h-[11in] px-[0.75in] py-[0.65in] shadow-md font-sans"
      style={{ background: "#FFFFFF", color: INK }}
    >
      <header>
        <h1 className="text-[34px] font-extrabold uppercase leading-[1.05] tracking-tight">
          {data.fullName}
        </h1>
        {data.headline && (
          <p className="text-[14.5px] font-bold uppercase tracking-wide mt-1.5" style={{ color: BLUE }}>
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
        <div className="mt-3" style={{ height: 3, background: BLUE }} />
      </header>

      {data.summary?.trim() && (
        <Section title="Profile">
          <p className="text-[14.5px] leading-relaxed">{data.summary.trim()}</p>
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Technical Skills">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14.5px]">
            {skills.map((skill, i) => (
              <li key={`${skill}-${i}`} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden style={{ color: MUTED }}>
                    •
                  </span>
                )}
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {hasStructuredJobs ? (
        <Section title="Experience">
          <div className="space-y-4">
            {data.experience!.map((job, i) => (
              <div key={i}>
                <p className="text-[15px] font-bold leading-tight">
                  {job.title}
                  {job.company ? `  |  ${job.company}` : ""}
                </p>
                {joinMeta([job.location, job.period]) && (
                  <p className="text-[12.5px] mb-1.5" style={{ color: MUTED }}>
                    {joinMeta([job.location, job.period])}
                  </p>
                )}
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

      {(data.education?.length ?? 0) > 0 && (
        <Section title="Education">
          <div className="space-y-2.5">
            {data.education!.map((ed, i) => (
              <div key={i}>
                <p className="text-[15px] font-bold leading-tight">
                  {ed.degree}
                  {ed.school ? `  —  ${ed.school}` : ""}
                </p>
                {joinMeta([ed.location, ed.year]) && (
                  <p className="text-[12.5px]" style={{ color: MUTED }}>
                    {joinMeta([ed.location, ed.year])}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {(data.certifications?.length ?? 0) > 0 && (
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
  )
}