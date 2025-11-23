import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-28">
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Book Your Perfect{' '}
            <span className="text-primary">Experience</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Discover and book appointments at top salons, gyms, event venues,
            and hotels. All in one place.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/services">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/provider/register">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                List Your Business
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
