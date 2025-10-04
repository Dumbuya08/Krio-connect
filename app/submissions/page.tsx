"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Clock } from "lucide-react"
import { useEffect, useState } from "react"

interface Submission {
  id: number
  date: string
  transcription: string
  translation: string
  status: "correct" | "incorrect" | "pending"
  score: number | null
}

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await fetch("/api/submissions")
        if (response.ok) {
          const data = await response.json()
          setSubmissions(data)
        }
      } catch (error) {
        console.error("Failed to fetch submissions:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSubmissions()
  }, [])

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-background pb-20 md:ml-64 md:pb-8">
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">My Submissions</h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Track your transcription practice history and results
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : submissions.length === 0 ? (
            <Card className="py-12">
              <CardContent className="text-center">
                <p className="text-lg text-muted-foreground">
                  No submissions yet. Start practicing to see your results here!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {submissions.map((submission) => (
                <Card key={submission.id} className="overflow-hidden">
                  <CardHeader className="bg-muted/30">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Submission #{submission.id}</CardTitle>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{submission.date}</span>
                        {submission.status === "correct" && (
                          <Badge className="gap-1 bg-green-500">
                            <CheckCircle2 className="h-3 w-3" />
                            Correct
                          </Badge>
                        )}
                        {submission.status === "incorrect" && (
                          <Badge variant="destructive" className="gap-1">
                            <XCircle className="h-3 w-3" />
                            Incorrect
                          </Badge>
                        )}
                        {submission.status === "pending" && (
                          <Badge variant="secondary" className="gap-1">
                            <Clock className="h-3 w-3" />
                            Pending
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Your Transcription</h3>
                        <p className="text-base text-foreground">{submission.transcription}</p>
                      </div>
                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Krio Translation</h3>
                        <p className="text-base text-foreground">{submission.translation}</p>
                      </div>
                    </div>
                    {submission.score !== null && (
                      <div className="mt-4 border-t pt-4">
                        <span className="text-sm font-medium text-muted-foreground">Score: </span>
                        <span className="text-lg font-bold text-primary">{submission.score}%</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
