import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Briefcase } from 'lucide-react'
import { FadeIn } from '@/components/dashboard/fade-in'
import { PageHeader } from '@/components/dashboard/page-header'
import { ApplicationCard } from '@/components/dashboard/application-card'

const STATUS_CHIP: Record<string, string> = {
  applied: 'bg-[#1170CD]/10 text-[#1170CD]',
  interview: 'bg-amber-100 text-amber-800',
  offer: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  withdrawn: 'bg-gray-200 text-gray-700',
}

export default async function HistoryPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: applications } = await supabase
    .from('applications')
    .select('id, company, job_title, status, notes, applied_at, resume_version_id, resume_versions(match_level)')
    .eq('user_id', user.id)
    .order('applied_at', { ascending: false })

  const rows = applications ?? []

  const counts = rows.reduce<Record<string, number>>((acc, r) => {
    acc[r.status] = (acc[r.status] ?? 0) + 1
    return acc
  }, {})

  return (
    <FadeIn>
      <div className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-8">
        <PageHeader
          title="Application history"
          description={
            rows.length === 0
              ? 'Track the jobs you apply to and the resume you used for each.'
              : `${rows.length} application${rows.length === 1 ? '' : 's'} tracked`
          }
        />

        {rows.length > 0 && (
          <div className="-mt-2 mb-5 flex flex-wrap gap-2">
            {Object.entries(counts).map(([status, n]) => (
              <span
                key={status}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  STATUS_CHIP[status] ?? STATUS_CHIP.applied
                }`}
              >
                {n} {status}
              </span>
            ))}
          </div>
        )}

        {rows.length === 0 ? (
          <div className="rounded-3xl border border-white/70 bg-white/85 p-8 text-center shadow-sm backdrop-blur">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1170CD]/10">
              <Briefcase className="h-6 w-6 text-[#1170CD]" />
            </div>
            <p className="mx-auto mb-4 max-w-md text-sm text-[#425066]">
              When you tailor a resume and use it to apply, tap &quot;Mark as Applied&quot; on the
              review page, or log it from the extension, and it will show up here.
            </p>
            <Link
              href="/dashboard/create"
              className="inline-block rounded-lg bg-[#1170CD] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F5FB3]"
            >
              Tailor a resume
            </Link>
          </div>
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {rows.map((app) => {
              // Supabase may return the joined row as an object or a one-item array.
              const rv = Array.isArray(app.resume_versions)
                ? app.resume_versions[0]
                : app.resume_versions

              return (
                <ApplicationCard
                  key={app.id}
                  app={{
                    id: app.id,
                    company: app.company,
                    job_title: app.job_title,
                    status: app.status,
                    notes: app.notes ?? null,
                    appliedLabel: new Date(app.applied_at).toLocaleDateString('en-PH', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }),
                    resume_version_id: app.resume_version_id,
                    match_level: (rv as { match_level?: string } | null)?.match_level ?? null,
                  }}
                />
              )
            })}
          </ul>
        )}
      </div>
    </FadeIn>
  )
}