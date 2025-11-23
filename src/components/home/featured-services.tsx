import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star } from 'lucide-react'
import Link from 'next/link'

const featuredServices = [
  {
    id: '1',
    name: 'Premium Hair Styling',
    provider: 'Luxury Salon & Spa',
    price: 85,
    rating: 4.9,
    reviews: 128,
    image: 'https://placehold.co/400x300/3b82f6/fff?text=Salon',
  },
  {
    id: '2',
    name: 'Personal Training Session',
    provider: 'FitLife Gym',
    price: 60,
    rating: 4.8,
    reviews: 95,
    image: 'https://placehold.co/400x300/10b981/fff?text=Gym',
  },
  {
    id: '3',
    name: 'Wedding Venue Package',
    provider: 'Grand Events Hall',
    price: 2500,
    rating: 5.0,
    reviews: 42,
    image: 'https://placehold.co/400x300/8b5cf6/fff?text=Events',
  },
]

export function FeaturedServices() {
  return (
    <section className="container py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold">Featured Services</h2>
        <p className="mt-2 text-muted-foreground">
          Top-rated experiences from trusted providers
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredServices.map((service) => (
          <Card key={service.id} className="overflow-hidden">
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="mb-1 text-lg font-semibold">{service.name}</h3>
              <p className="mb-3 text-sm text-muted-foreground">
                {service.provider}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{service.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({service.reviews} reviews)
                </span>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t p-4">
              <span className="text-xl font-bold">
                ${service.price}
              </span>
              <Link href={`/service/${service.id}`}>
                <Button>Book Now</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
