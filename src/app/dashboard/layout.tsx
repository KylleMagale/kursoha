import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('user_id', user.id)
    .maybeSingle()

  return (
    <DashboardShell name={profile?.full_name ?? ''} email={user.email ?? ''}>
      {children}
    </DashboardShell>
  )
}