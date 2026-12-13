import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  FileText,
  FolderOpen,
  History,
  LayoutGrid,
  Puzzle,
  Sparkles,
  UserRound,
  Zap,
} from 'lucide-react'
import { FadeIn } from '@/components/dashboard/fade-in'

const MATCH_PILL: Record<string, string> = {
  'Strong Match': 'bg-emerald-100 text-emerald-800',
  'Partial Match': 'bg-amber-100 text-amber-800',
  'Limited Match': 'bg-red-100 text-red-800',
}

function jobLabel(text: string | null) {
  const line =
    (text ?? '')
      .split('\n')
      .map((l) => l.trim())
      .find(Boolean) ?? 'Tailored resume'
  return line.length > 70 ? line.slice(0, 67) + '…' : line
}

function ActionCard({
  href,
  title,
  description,
  icon: Icon,
  tone,
  wide,
}: {
  href: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  tone: string
  wide?: boolean
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-4 rounded-2xl border border-[#1B2A4A]/8 bg-white/80 p-4 transition hover:-translate-y-0.5 hover:border-[#1170CD]/30 hover:shadow-md ${
        wide ? 'md:col-span-2' : ''
      }`}
    >
      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
        <Icon className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold text-[#0F1E38]">{title}</span>
        <span className="mt-0.5 block text-sm text-[#425066]">{description}</span>
      </span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1170CD]/10 text-[#1170CD] transition group-hover:bg-[#1170CD] group-hover:text-white">
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  )
}

function WelcomeArt() {
  return (
    <div aria-hidden="true" className="relative hidden h-44 w-72 lg:block">
      <div className="absolute right-6 top-0 h-40 w-32 rotate-12 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl shadow-[#1170CD]/15 backdrop-blur">
        <div className="mb-3 h-8 w-8 rounded-full bg-gradient-to-br from-[#5B8DEF] to-[#1170CD]" />
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-[#1170CD]/20" />
          <div className="h-2 w-4/5 rounded bg-[#1170CD]/15" />
          <div className="h-2 w-full rounded bg-[#1170CD]/20" />
          <div className="h-2 w-3/5 rounded bg-[#1170CD]/15" />
        </div>
      </div>
      <div className="absolute right-0 top-20 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#4F86F0] to-[#1170CD] shadow-lg shadow-[#1170CD]/30">
        <Sparkles className="h-6 w-6 text-white" />
      </div>
    </div>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, target_market, target_role_type')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!profile) redirect('/onboarding')

  const { data: recent } = await supabase
    .from('resume_versions')
    .select('id, job_description, match_level, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const firstName = profile.full_name?.split(' ')[0] || 'there'
  const rows = recent ?? []

  return (
    <FadeIn>
      <div className="mx-auto w-full max-w-5xl px-4 pb-12 sm:px-8">
        <div className="flex items-center justify-between gap-6 pb-8 pt-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#425066]">
              Welcome back,
            </p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-[#0F1E38] sm:text-5xl">
              {firstName}! <span aria-hidden="true"></span>
            </h1>
            <p className="mt-2 text-[#425066]">Create a standout resume in just a few clicks.</p>
            <p className="mt-3 inline-flex rounded-full border border-[#1170CD]/15 bg-white/80 px-3 py-1 text-xs font-medium text-[#1170CD]">
              {profile.target_market === 'Global Remote'
                ? 'Targeting Global Remote roles'
                : 'Targeting Local PH roles'}
              {profile.target_role_type ? ` · ${profile.target_role_type}` : ''}
            </p>
          </div>
          <WelcomeArt />
        </div>

        <section className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1170CD]/10">
                <Zap className="h-5 w-5 text-[#1170CD]" />
              </span>
              <h2 className="text-xl font-bold text-[#0F1E38]">Quick actions</h2>
            </div>
            <Link
              href="/dashboard/create"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1170CD] hover:underline"
            >
              Start creating something amazing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <ActionCard
              href="/dashboard/create"
              title="Tailor a resume"
              description="Paste a job description and get an honest ATS assessment."
              icon={FileText}
              tone="bg-[#1170CD]/10 text-[#1170CD]"
            />
            <ActionCard
              href="/onboarding"
              title="Your profile"
              description="Add and manage your personal information and preferences."
              icon={UserRound}
              tone="bg-violet-100 text-violet-600"
            />
            <ActionCard
              href="/dashboard/templates"
              title="Browse templates"
              description="Pick which resume layout to use next."
              icon={LayoutGrid}
              tone="bg-emerald-100 text-emerald-600"
            />
            <ActionCard
              href="/dashboard/history"
              title="Application history"
              description="See the jobs you've applied to and the resumes you used."
              icon={History}
              tone="bg-orange-100 text-orange-500"
            />
            <ActionCard
              href="/dashboard/extension"
              title="Chrome extension"
              description="Connect the extension so you can tailor a resume right from an Indeed job."
              icon={Puzzle}
              tone="bg-indigo-100 text-indigo-600"
              wide
            />
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1170CD]/10">
                <Activity className="h-5 w-5 text-[#1170CD]" />
              </span>
              <h2 className="text-xl font-bold text-[#0F1E38]">Recent activity</h2>
            </div>
            {rows.length > 0 && (
              <Link
                href="/dashboard/resumes"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1170CD] hover:underline"
              >
                View all resumes
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {rows.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1170CD]/10">
                <FolderOpen className="h-7 w-7 text-[#1170CD]" />
              </span>
              <p className="font-semibold text-[#0F1E38]">No recent activity yet</p>
              <p className="mt-1 text-sm text-[#425066]">
                Start creating a resume to see your activity here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#1B2A4A]/6">
              {rows.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/dashboard/review/${r.id}`}
                    className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-[#1B2A4A]/[0.03]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1170CD]/10">
                      <FileText className="h-5 w-5 text-[#1170CD]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-[#0F1E38]">
                        {jobLabel(r.job_description)}
                      </span>
                      <span className="block text-xs text-[#6B7A90]">
                        {new Date(r.created_at).toLocaleDateString('en-PH', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        MATCH_PILL[r.match_level] ?? 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {r.match_level}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </FadeIn>
  )
}