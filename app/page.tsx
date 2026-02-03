import { QuestionForm } from "@/components/QuestionForm"
import { QuestionList } from "@/components/QuestionList"
import { MessageCircle } from "lucide-react"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white shadow-sm rounded-2xl mb-4 border border-primary/10">
            <MessageCircle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
            RoundTable <span className="text-secondary">Questions</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            A safe space for anonymous voices. Share your thoughts, ask your burning questions, and fuel the discussion at our next round table.
          </p>
        </header>

        {/* Submission Form Section */}
        <section className="mb-20">
          <QuestionForm />
        </section>

        {/* Dynamic Question List Section */}
        <section>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-primary/10">
            <h2 className="text-2xl font-semibold font-headline flex items-center gap-2">
              Recent Submissions
              <span className="inline-flex items-center rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
                Live
              </span>
            </h2>
            <div className="text-sm text-muted-foreground font-body">
              Displaying all anonymous inputs
            </div>
          </div>
          <QuestionList />
        </section>
      </div>

      <footer className="py-12 mt-20 border-t border-primary/10 text-center text-muted-foreground">
        <p className="text-sm font-body">&copy; {new Date().getFullYear()} RoundTable Questions. Anonymous & Secure.</p>
      </footer>

      <Toaster />
    </main>
  )
}
