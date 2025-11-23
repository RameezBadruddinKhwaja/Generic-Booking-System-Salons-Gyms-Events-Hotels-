import Link from 'next/link'
import { Calendar } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">BookIt</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Universal booking system for salons, gyms, events, and hotels
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">For Customers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-primary">
                  Browse Services
                </Link>
              </li>
              <li>
                <Link href="/user/bookings" className="hover:text-primary">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-primary">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">For Providers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/provider/register" className="hover:text-primary">
                  List Your Business
                </Link>
              </li>
              <li>
                <Link href="/provider/dashboard" className="hover:text-primary">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} BookIt. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
