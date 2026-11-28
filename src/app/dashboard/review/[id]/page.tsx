import { createClient } from '@/utils/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { ResumeReview } from '@/components/dashboard/resume-review'
import type { ResumeData } from '@/components/resume/template1'

export default async function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const sp = await searchParams
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''
  const suggested = {
    company: first(sp.company).slice(0, 120),
    jobTitle: first(sp.title).slice(0, 120),
  }
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: resumeVersion } = await supabase
    .from('resume_versions')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle()

  if (!resumeVersion) notFound()

  const { data: application } = await supabase
    .from('applications')
    .select('id, company, job_title, status')
    .eq('resume_version_id', id)
    .eq('user_id', user.id)
    .maybeSingle()

  const { data: profileRow } = await supabase
    .from('profiles')
    .select('full_name, phone, skills_summary, education, certifications, headline, tagline, location, links')
    .eq('user_id', user.id)
    .maybeSingle()

  const profile: ResumeData = {
    fullName: profileRow?.full_name ?? '',
    email: user.email ?? '',
    phone: profileRow?.phone ?? '',
    headline: profileRow?.headline ?? '',
    tagline: profileRow?.tagline ?? '',
    location: profileRow?.location ?? '',
    links: Array.isArray(profileRow?.links) ? profileRow.links : [],
    skills: profileRow?.skills_summary ?? '',
    education: Array.isArray(profileRow?.education) ? profileRow.education : [],
    certifications: Array.isArray(profileRow?.certifications) ? profileRow.certifications : [],
  }

    return (
    <ResumeReview
      profile={profile}
      resumeVersion={resumeVersion}
      application={application ?? null}
      suggested={suggested}
    />
  )
}