import { NextRequest, NextResponse } from "next/server"
import { createHash } from "crypto"
import { createAdminClient } from "@/utils/supabase/admin"
import { runTailor, type JobInput } from "@/lib/tailor"

// Resumes the extension may create per user in 24 hours. Protects your Groq quota.
const DAILY_LIMIT = 30
const DEFAULT_TEMPLATE_ID = "template1"

export async function POST(request: NextRequest) {
  try {
    // 1. Identify the user from the extension key (Authorization: Bearer ksk_...)
    const authHeader = request.headers.get("authorization") ?? ""
    const match = authHeader.match(/^Bearer\s+(ksk_[A-Za-z0-9_-]+)$/)
    if (!match) {
      return NextResponse.json({ error: "Missing or invalid extension key." }, { status: 401 })
    }

    const keyHash = createHash("sha256").update(match[1]).digest("hex")
    const admin = createAdminClient()

    const { data: keyRow, error: keyError } = await admin
      .from("extension_keys")
      .select("id, user_id")
      .eq("key_hash", keyHash)
      .maybeSingle()

    if (keyError) {
      console.error("Key lookup error:", keyError)
      return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
    }
    if (!keyRow) {
      return NextResponse.json({ error: "Invalid or revoked extension key." }, { status: 401 })
    }

    // From here on, EVERY query must be scoped to this user id (the admin client skips RLS).
    const userId: string = keyRow.user_id

    // 2. Validate the input
    let body: { jobDescription?: unknown }
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
    }

    const jobDescription = typeof body.jobDescription === "string" ? body.jobDescription.trim() : ""
    if (!jobDescription) {
      return NextResponse.json({ error: "Job description is required." }, { status: 400 })
    }
    if (jobDescription.length > 30000) {
      return NextResponse.json(
        { error: "Job description is too long. Please provide a shorter job posting." },
        { status: 400 },
      )
    }

    // 3. Daily limit
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    const { count, error: countError } = await admin
      .from("resume_versions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", since)

    if (countError) {
      console.warn("Daily limit check skipped (count failed):", countError)
    } else if ((count ?? 0) >= DAILY_LIMIT) {
      return NextResponse.json(
        { error: `Daily limit reached (${DAILY_LIMIT} resumes). Try again tomorrow.` },
        { status: 429 },
      )
    }

    // 4. Load the profile
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle()

    if (profileError) {
      console.error("Profile lookup error:", profileError)
      return NextResponse.json({ error: "Unable to load your profile." }, { status: 500 })
    }
    if (!profile) {
      return NextResponse.json(
        { error: "Complete your profile in Kursoha before tailoring a resume." },
        { status: 400 },
      )
    }

    const jobs: JobInput[] = Array.isArray(profile.work_experience) ? profile.work_experience : []
    if (jobs.length === 0) {
      return NextResponse.json(
        { error: "Add at least one job in your Kursoha profile before tailoring a resume." },
        { status: 400 },
      )
    }

    // 5. Tailor
    const result = await runTailor(profile as Record<string, unknown>, jobs, jobDescription)
    if (!result) {
      return NextResponse.json(
        { error: "The AI response couldn't be parsed. Please try again." },
        { status: 502 },
      )
    }

    // 6. Save, the same shape the web Create page saves
    const tailoredExperience = jobs.map((job, i) => ({
      title: job.title,
      company: job.company,
      location: job.location || undefined,
      period: job.period || undefined,
      bullets: result.experience[i]?.bullets ?? [],
    }))

    const { data: saved, error: saveError } = await admin
      .from("resume_versions")
      .insert({
        user_id: userId,
        job_description: jobDescription,
        match_level: result.matchLevel,
        match_note: result.matchNote,
        tailored_experience: tailoredExperience,
        intro_message: result.introMessage,
        template_id: DEFAULT_TEMPLATE_ID,
      })
      .select("id")
      .single()

    if (saveError || !saved) {
      console.error("Failed to save resume version:", saveError)
      return NextResponse.json(
        { error: "Tailoring succeeded, but saving the result failed. Please try again." },
        { status: 500 },
      )
    }

    // 7. Record that the key was used (best effort)
    await admin
      .from("extension_keys")
      .update({ last_used_at: new Date().toISOString() })
      .eq("id", keyRow.id)

    return NextResponse.json({
      id: saved.id,
      matchLevel: result.matchLevel,
      matchNote: result.matchNote,
      reviewPath: `/dashboard/review/${saved.id}`,
    })
  } catch (err) {
    console.error("Extension tailor error:", err)
    return NextResponse.json({ error: "Something went wrong while tailoring." }, { status: 500 })
  }
}