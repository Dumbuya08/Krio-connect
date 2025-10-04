import { NextResponse } from "next/server"

// Mock database - in production, use a real database
const submissions: any[] = []

export async function GET() {
  // In production, fetch from database with user authentication
  return NextResponse.json(submissions)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { transcription, translation, audioUrl } = body

    // In production, save to database with user ID and timestamp
    const newSubmission = {
      id: submissions.length + 1,
      date: new Date().toISOString().split("T")[0],
      transcription,
      translation,
      audioUrl,
      status: "pending",
      score: null,
    }

    submissions.push(newSubmission)

    return NextResponse.json({ success: true, submission: newSubmission })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 })
  }
}
