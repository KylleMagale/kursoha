import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Briefcase } from 'lucide-react'
import { FadeIn } from '@/components/dashboard/fade-in'
import { ApplicationCard } from '@/components/dashboard/application-card'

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

  return (
    <div className="min-h-screen bg-[#EFF2F9] px-4 sm:px-6 py-8 sm:py-12">
      <FadeIn>
        <div className="max-w-2xl mx-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#425066] hover:text-[#1170CD] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to dashboard
          </Link>

          <h1 className="text-2xl font-semibold text-[#0F1E38] mb-1">Application history</h1>
          <p className="text-sm text-[#425066] mb-6">
            {rows.length === 0
              ? 'Nothing here yet.'
              : `${rows.length} application${rows.length === 1 ? '' : 's'} tracked`}
          </p>

          {rows.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-[#1B2A4A]/8 shadow-sm p-6 text-center">
              <div className="mx-auto w-11 h-11 rounded-xl bg-[#1170CD]/10 flex items-center justify-center mb-3">
                <Briefcase className="w-5 h-5 text-[#1170CD]" />
              </div>
              <p className="text-sm text-[#425066] mb-4">
                When you tailor a resume and use it to apply, tap &quot;Mark as Applied&quot; on the
                review page and it will show up here.
              </p>
              <Link
                href="/dashboard/create"
                className="inline-block bg-[#1170CD] hover:bg-[#0F5FB3] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Tailor a resume
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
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
    </div>
  )
}