import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Scissors, Dumbbell, Calendar, Hotel } from 'lucide-react'

const categories = [
  {
    name: 'Salons',
    icon: Scissors,
    description: 'Hair, nails, and beauty services',
    href: '/services?category=salon',
  },
  {
    name: 'Gyms',
    icon: Dumbbell,
    description: 'Fitness classes and training',
    href: '/services?category=gym',
  },
  {
    name: 'Events',
    icon: Calendar,
    description: 'Venues and event spaces',
    href: '/services?category=event',
  },
  {
    name: 'Hotels',
    icon: Hotel,
    description: 'Rooms and accommodations',
    href: '/services?category=hotel',
  },
]

export function Categories() {
  return (
    <section className="container py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold">Browse by Category</h2>
        <p className="mt-2 text-muted-foreground">
          Find the perfect service for your needs
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <Link key={category.name} href={category.href}>
              <Card className="group cursor-pointer transition-all hover:border-primary hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
