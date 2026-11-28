import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/utils/supabase/server"
import { runTailor, type JobInput } from "@/lib/tailor"

interface TailorRequestBody {
  jobDescription: string
}

export async function POST(request: NextRequest) {
  try {
    const body: TailorRequestBody = await request.json()
    const { jobDescription } = body

    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
      return NextResponse.json({ error: "Job description is required." }, { status: 400 })
    }

    const trimmedJobDescription = jobDescription.trim()

    if (trimmedJobDescription.length > 30000) {
      return NextResponse.json(
        { error: "Job description is too long. Please provide a shorter job posting." },
        { status: 400 },
      )
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle()

    if (profileError) {
      console.error("Profile lookup error:", profileError)
      return NextResponse.json({ error: "Unable to load your profile." }, { status: 500 })
    }

    if (!profile) {
      return NextResponse.json(
        { error: "Complete your profile in Onboarding before tailoring a resume." },
        { status: 400 },
      )
    }

    const jobs: JobInput[] = Array.isArray(profile.work_experience) ? profile.work_experience : []

    if (jobs.length === 0) {
      return NextResponse.json(
        { error: "Add at least one job in Onboarding before tailoring a resume." },
        { status: 400 },
      )
    }

    const result = await runTailor(profile as Record<string, unknown>, jobs, trimmedJobDescription)

    if (!result) {
      return NextResponse.json(
        { error: "The AI response couldn't be parsed. Please try again." },
        { status: 502 },
      )
    }

    return NextResponse.json(result)
  } catch (err) {
    console.error("Tailor API error:", err)
    return NextResponse.json({ error: "Something went wrong while tailoring." }, { status: 500 })
  }
}