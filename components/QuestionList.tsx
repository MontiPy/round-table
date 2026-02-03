"use client"

import { useEffect, useState } from "react"
import { supabase, type Question } from "@/lib/supabase"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export function QuestionList() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch initial questions
    async function fetchQuestions() {
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching questions:", error)
      } else {
        setQuestions(data || [])
      }
      setLoading(false)
    }

    fetchQuestions()

    // Subscribe to real-time updates
    const channel = supabase
      .channel("questions-channel")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "questions",
        },
        (payload) => {
          setQuestions((prev) => [payload.new as Question, ...prev])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Card key={n} className="animate-pulse bg-white/50 border-none h-40">
            <CardContent />
          </Card>
        ))}
      </div>
    )
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground bg-white/40 rounded-xl mt-8 border-2 border-dashed">
        <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-20" />
        <p className="font-medium">No questions yet. Be the first to ask!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {questions.map((q) => (
        <Card
          key={q.id}
          className="question-card-enter hover:shadow-md transition-shadow duration-300 border-primary/10 overflow-hidden group flex flex-col"
        >
          <CardContent className="p-6 flex flex-col h-full">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="p-1.5 bg-secondary/10 rounded-lg">
                  <MessageSquare className="h-4 w-4 text-secondary" />
                </div>
              </div>
              <p className="text-foreground leading-relaxed font-body">{q.text}</p>
            </div>
            <div className="mt-6 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>
                  {q.created_at
                    ? formatDistanceToNow(new Date(q.created_at), { addSuffix: true })
                    : "Just now"}
                </span>
              </div>
              <span className="font-medium text-primary uppercase tracking-wider text-[10px]">
                Anonymous
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
