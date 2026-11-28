import { createHash } from "crypto"
import type { NextRequest } from "next/server"
import { createAdminClient } from "@/utils/supabase/admin"

// SERVER ONLY. Returns the user an extension key belongs to, or null if the
// key is missing, malformed, unknown or revoked.
export async function authenticateExtensionKey(
  request: NextRequest,
): Promise<{ userId: string; keyId: string } | null> {
  const header = request.headers.get("authorization") ?? ""
  const match = header.match(/^Bearer\s+(ksk_[A-Za-z0-9_-]+)$/)
  if (!match) return null

  const keyHash = createHash("sha256").update(match[1]).digest("hex")
  const admin = createAdminClient()

  const { data, error } = await admin
    .from("extension_keys")
    .select("id, user_id")
    .eq("key_hash", keyHash)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  return { userId: data.user_id, keyId: data.id }
}