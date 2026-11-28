import { NextResponse } from "next/server"
import { randomBytes, createHash } from "crypto"
import { createClient } from "@/utils/supabase/server"
import { createAdminClient } from "@/utils/supabase/admin"

const MAX_KEYS = 5

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 })
  }

  let label = "My browser"
  try {
    const body = await request.json()
    if (typeof body?.label === "string" && body.label.trim()) {
      label = body.label.trim().slice(0, 40)
    }
  } catch {
    // no body is fine, keep the default label
  }

  // Counts only this user's keys (row-level security applies here).
  const { count, error: countError } = await supabase
    .from("extension_keys")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)

  if (countError) {
    console.error("Key count failed:", countError)
    return NextResponse.json({ error: "Couldn't create a key. Please try again." }, { status: 500 })
  }

  if ((count ?? 0) >= MAX_KEYS) {
    return NextResponse.json(
      { error: `You can have up to ${MAX_KEYS} keys. Revoke one first.` },
      { status: 400 },
    )
  }

  // The plain key is returned once and never stored. Only its hash is saved.
  const key = "ksk_" + randomBytes(32).toString("base64url")
  const keyHash = createHash("sha256").update(key).digest("hex")

  const admin = createAdminClient()
  const { data: record, error: insertError } = await admin
    .from("extension_keys")
    .insert({
      user_id: user.id,
      label,
      key_hash: keyHash,
      key_prefix: key.slice(0, 10),
    })
    .select("id, label, key_prefix, created_at, last_used_at")
    .single()

  if (insertError || !record) {
    console.error("Key insert failed:", insertError)
    return NextResponse.json({ error: "Couldn't create a key. Please try again." }, { status: 500 })
  }

  return NextResponse.json({ key, record })
}