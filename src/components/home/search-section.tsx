'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, MapPin, Calendar } from 'lucide-react'

export function SearchSection() {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('')

  const handleSearch = () => {
    console.log('Searching:', { searchTerm, location })
  }

  return (
    <section className="container -mt-8 relative z-20">
      <div className="mx-auto max-w-4xl rounded-lg border bg-card p-6 shadow-lg">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-center gap-2 rounded-md border bg-background px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 focus-visible:ring-0"
            />
          </div>
          <div className="flex items-center gap-2 rounded-md border bg-background px-3">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border-0 focus-visible:ring-0"
            />
          </div>
          <Button onClick={handleSearch} className="w-full">
            <Calendar className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>
      </div>
    </section>
  )
}
