"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Languages, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function PracticePage() {
  const [transcription, setTranscription] = useState("")
  const [translation, setTranslation] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const { toast } = useToast()

  // Simulate real-time translation (in production, this would call an API)
  useEffect(() => {
    if (transcription.trim()) {
      setIsTranslating(true)
      const timer = setTimeout(() => {
        // Mock translation - in production, call your translation API
        setTranslation(`[Krio translation of: "${transcription}"]`)
        setIsTranslating(false)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setTranslation("")
    }
  }, [transcription])

  const handleNewAudio = async () => {
    try {
      // In production, fetch from your backend: GET /audio/random
      toast({
        title: "Loading audio...",
        description: "Fetching a new audio file for practice",
      })
      // Mock audio URL
      setAudioUrl("/placeholder-audio.mp3")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load audio file",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = async () => {
    if (!transcription.trim()) {
      toast({
        title: "Empty transcription",
        description: "Please type your transcription before submitting",
        variant: "destructive",
      })
      return
    }

    try {
      // In production, call your backend: POST /api/submissions
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transcription,
          translation,
          audioUrl,
        }),
      })

      if (!response.ok) throw new Error("Failed to submit")

      toast({
        title: "Submitted!",
        description: "Your transcription has been submitted for review",
      })

      // Reset form
      setTranscription("")
      setTranslation("")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit transcription",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 pb-20 md:ml-64 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          {/* Header */}
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-start">
            <div>
              <h1 className="mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                Practice Transcription
              </h1>
              <p className="text-base text-muted-foreground md:text-lg">
                Listen, type what you hear, and see it translated to Krio
              </p>
            </div>
            <Button onClick={handleNewAudio} variant="outline" size="lg" className="gap-2 border-2 bg-transparent">
              <Languages className="h-5 w-5" />
              New Audio
            </Button>
          </div>

          {/* Audio Player */}
          {audioUrl && (
            <div className="mb-6">
              <audio controls className="w-full rounded-lg">
                <source src={audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}

          {/* Transcription Input */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-foreground">Type your transcription here</label>
            <Textarea
              value={transcription}
              onChange={(e) => setTranscription(e.target.value)}
              placeholder="Listen to the audio and type what you hear in English..."
              className="min-h-[240px] resize-none text-base"
            />
          </div>

          {/* Submit Button */}
          <div className="mb-8 flex justify-end">
            <Button
              onClick={handleSubmit}
              size="lg"
              className="gap-2 bg-gradient-to-r from-primary to-secondary text-lg font-semibold text-white hover:opacity-90"
            >
              <Send className="h-5 w-5" />
              Submit Transcription
            </Button>
          </div>

          {/* Translation Display */}
          <div className="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 md:p-8">
            <div className="mb-4 flex items-center gap-2">
              <Languages className="h-6 w-6 text-secondary" />
              <h2 className="text-xl font-bold text-foreground md:text-2xl">Krio Translation</h2>
            </div>
            <div className="min-h-[120px] rounded-lg bg-white/60 p-4 md:p-6">
              {isTranslating ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  Translating...
                </div>
              ) : translation ? (
                <p className="text-base leading-relaxed text-foreground md:text-lg">{translation}</p>
              ) : (
                <p className="text-muted-foreground">Your Krio translation will appear here as you type...</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
