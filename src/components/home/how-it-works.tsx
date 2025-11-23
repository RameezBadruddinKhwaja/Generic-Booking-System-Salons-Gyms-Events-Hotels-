import { Search, Calendar, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Browse & Search',
    description: 'Find the perfect service or provider in your area',
  },
  {
    icon: Calendar,
    title: 'Book Online',
    description: 'Select your preferred date, time, and any extras',
  },
  {
    icon: CheckCircle,
    title: 'Confirm & Enjoy',
    description: 'Receive instant confirmation and enjoy your booking',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-muted/40 py-16">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="mt-2 text-muted-foreground">
            Three simple steps to your perfect booking
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="absolute left-1/2 top-8 -z-10 hidden h-0.5 w-full bg-primary/20 md:block">
                  {index === steps.length - 1 && <div className="hidden" />}
                </div>
                <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
