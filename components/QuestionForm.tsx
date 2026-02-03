"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Send, User } from "lucide-react"
import { useToast } from "@/components/ToastProvider"

export function QuestionForm() {
  const [isPending, setIsPending] = useState(false)
  const [questionText, setQuestionText] = useState("")
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!questionText.trim()) return

    setIsPending(true)

    try {
      const { error } = await supabase
        .from("questions")
        .insert([{ text: questionText.trim() }])

      if (error) throw error

      toast({
        title: "Question Submitted",
        description: "Your question has been sent to the round table.",
      })
      setQuestionText("")
    } catch (error) {
      console.error("Error submitting question:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not submit your question. Please try again.",
      })
    } finally {
      setIsPending(false)
    }
  }

  const isButtonDisabled = isPending || !questionText.trim()

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-primary/20 rounded-full">
            <User className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-xl font-headline">Anonymous Submission</CardTitle>
        </div>
        <CardDescription>
          Ask anything for the Round Table. Your identity remains private.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Type your question here..."
            className="min-h-[120px] resize-none focus:ring-secondary focus:border-secondary transition-all"
            required
            disabled={isPending}
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              className="bg-secondary hover:bg-secondary/90 text-white gap-2 font-medium"
              disabled={isButtonDisabled}
            >
              {isPending ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Question
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
