import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/utils/supabase/admin"
import { authenticateExtensionKey } from "@/lib/extension-auth"

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateExtensionKey(request)
    if (!auth) {
      return NextResponse.json({ error: "Invalid or revoked extension key." }, { status: 401 })
    }

    let body: { resumeVersionId?: unknown; company?: unknown; jobTitle?: unknown }
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
    }

    const resumeVersionId = typeof body.resumeVersionId === "string" ? body.resumeVersionId : ""
    const company = typeof body.company === "string" ? body.company.trim().slice(0, 120) : ""
    const jobTitle = typeof body.jobTitle === "string" ? body.jobTitle.trim().slice(0, 120) : ""

    if (!resumeVersionId || !company || !jobTitle) {
      return NextResponse.json(
        { error: "A resume, company and job title are required." },
        { status: 400 },
      )
    }

    const admin = createAdminClient()

    // The resume must belong to the user who owns this key.
    const { data: resume, error: resumeError } = await admin
      .from("resume_versions")
      .select("id")
      .eq("id", resumeVersionId)
      .eq("user_id", auth.userId)
      .maybeSingle()

    if (resumeError) {
      console.error("Resume lookup error:", resumeError)
      return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
    }
    if (!resume) {
      return NextResponse.json({ error: "Resume not found." }, { status: 404 })
    }

    const { error: insertError } = await admin.from("applications").insert({
      user_id: auth.userId,
      resume_version_id: resumeVersionId,
      company,
      job_title: jobTitle,
    })

    if (insertError) {
      // 23505 = this resume is already marked as applied. That's fine.
      if (insertError.code === "23505") {
        return NextResponse.json({ ok: true, alreadyMarked: true })
      }
      console.error("Application insert error:", insertError)
      return NextResponse.json({ error: "Couldn't log the application." }, { status: 500 })
    }

    await admin
      .from("extension_keys")
      .update({ last_used_at: new Date().toISOString() })
      .eq("id", auth.keyId)

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Extension applications error:", err)
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
  }
}