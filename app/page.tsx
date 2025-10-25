import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="font-bold text-xl">VitaMatch</div>
          <Link href="/quiz">
            <Button>Take the Quiz</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Find Your Perfect Vitamin Match
                </h1>
                <p className="text-muted-foreground md:text-xl">
                  Our personalized quiz helps you discover the right supplements for your unique health needs.
                </p>
                <Link href="/quiz">
                  <Button size="lg" className="mt-4">
                    Start Quiz <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="flex justify-center">
                <img
                  src="/placeholder.svg?height=400&width=400"
                  width={400}
                  height={400}
                  alt="Vitamin supplements"
                  className="rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl mb-6">How It Works</h2>
            <div className="grid gap-8 md:grid-cols-3 md:gap-12 max-w-3xl mx-auto">
              <div className="space-y-2">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4">
                  1
                </div>
                <h3 className="font-medium">Take the Quiz</h3>
                <p className="text-sm text-muted-foreground">Answer a few simple questions about your health</p>
              </div>
              <div className="space-y-2">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4">
                  2
                </div>
                <h3 className="font-medium">Get Recommendations</h3>
                <p className="text-sm text-muted-foreground">Receive personalized supplement suggestions</p>
              </div>
              <div className="space-y-2">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4">
                  3
                </div>
                <h3 className="font-medium">Shop with Confidence</h3>
                <p className="text-sm text-muted-foreground">Purchase products tailored to your needs</p>
              </div>
            </div>
            <Link href="/quiz">
              <Button className="mt-8">Start Now</Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container flex justify-between items-center">
          <p className="text-sm text-muted-foreground">© 2025 VitaMatch. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
