import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { FadeIn } from '@/components/dashboard/fade-in'
import { PageHeader } from '@/components/dashboard/page-header'
import { ExtensionKeys, type KeyRow } from '@/components/dashboard/extension-keys'

function formatDate(value: string | null) {
  if (!value) return 'Never'
  return new Date(value).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })
}

const STEPS = [
  'Create a key below and copy it.',
  'Click the Kursoha icon in Chrome and paste the key once.',
  'Open a job on Indeed PH and click "Tailor this job".',
]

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
    <FadeIn>
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-8">
        <PageHeader
          title="Connect the extension"
          description="A key lets the extension tailor resumes for you without sharing your login."
        />

        <ol className="mb-6 grid gap-3 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step}
              className="rounded-2xl border border-white/70 bg-white/85 p-4 text-sm text-[#425066] shadow-sm backdrop-blur"
            >
              <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1170CD] text-xs font-bold text-white">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <ExtensionKeys initialKeys={keys} />
      </div>
    </FadeIn>
  )
}