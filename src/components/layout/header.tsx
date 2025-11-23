'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, Menu, User } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <Calendar className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">BookIt</span>
          </Link>
          <nav className="hidden gap-6 md:flex">
            <Link
              href="/services"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="/providers"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Providers
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              How It Works
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/user/bookings">
            <Button variant="ghost" size="sm">
              My Bookings
            </Button>
          </Link>
          <Link href="/auth/signin">
            <Button size="sm">
              <User className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
