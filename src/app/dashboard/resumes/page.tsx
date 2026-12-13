import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, FolderOpen } from 'lucide-react'
import { FadeIn } from '@/components/dashboard/fade-in'
import { PageHeader } from '@/components/dashboard/page-header'
import { ResumeCard } from '@/components/dashboard/resume-card'

function jobLabel(text: string | null) {
  const line =
    (text ?? '')
      .split('\n')
      .map((l) => l.trim())
      .find(Boolean) ?? 'Tailored resume'
  return line.length > 90 ? line.slice(0, 87) + '…' : line
}

export default async function ResumesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const [{ data: resumes }, { data: applied }] = await Promise.all([
    supabase
      .from('resume_versions')
      .select('id, job_description, match_level, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('applications')
      .select('resume_version_id')
      .eq('user_id', user.id),
  ])

  const rows = resumes ?? []
  const appliedIds = new Set((applied ?? []).map((a) => a.resume_version_id))

  return (
    <FadeIn>
      <div className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-8">
        <PageHeader
          title="My resumes"
          description={
            rows.length === 0
              ? 'Every resume you tailor is saved here.'
              : `${rows.length} tailored resume${rows.length === 1 ? '' : 's'} saved`
          }
          action={
            <Link
              href="/dashboard/create"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1170CD] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F5FB3]"
            >
              Tailor a resume
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {rows.length === 0 ? (
          <div className="rounded-3xl border border-white/70 bg-white/85 p-8 text-center shadow-sm backdrop-blur">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1170CD]/10">
              <FolderOpen className="h-6 w-6 text-[#1170CD]" />
            </div>
            <p className="mx-auto max-w-md text-sm text-[#425066]">
              You haven&apos;t tailored a resume yet. Paste a job description and your first one
              will show up here.
            </p>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {rows.map((r) => (
              <ResumeCard
                key={r.id}
                resume={{
                  id: r.id,
                  label: jobLabel(r.job_description),
                  dateLabel: new Date(r.created_at).toLocaleDateString('en-PH', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  }),
                  matchLevel: r.match_level,
                  applied: appliedIds.has(r.id),
                }}
              />
            ))}
          </ul>
        )}
      </div>
    </FadeIn>
  )
}