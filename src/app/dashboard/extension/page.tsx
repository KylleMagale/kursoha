import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { FadeIn } from '@/components/dashboard/fade-in'
import { ExtensionKeys, type KeyRow } from '@/components/dashboard/extension-keys'

function formatDate(value: string | null) {
  if (!value) return 'Never'
  return new Date(value).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default async function ExtensionPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data } = await supabase
    .from('extension_keys')
    .select('id, label, key_prefix, created_at, last_used_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const keys: KeyRow[] = (data ?? []).map((k) => ({
    id: k.id,
    label: k.label,
    key_prefix: k.key_prefix,
    createdLabel: formatDate(k.created_at),
    lastUsedLabel: formatDate(k.last_used_at),
  }))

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

          <h1 className="text-2xl font-semibold text-[#0F1E38] mb-1">Connect the extension</h1>
          <p className="text-sm text-[#425066] mb-6">
            Create a key, then paste it into the Kursoha Chrome extension once. It lets the
            extension tailor resumes for you without sharing your login.
          </p>

          <ExtensionKeys initialKeys={keys} />
        </div>
      </FadeIn>
    </div>
  )
}