import { Suspense } from 'react'
import { SearchSection } from '@/components/home/search-section'
import { FeaturedServices } from '@/components/home/featured-services'
import { HowItWorks } from '@/components/home/how-it-works'
import { Categories } from '@/components/home/categories'
import { Hero } from '@/components/home/hero'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Suspense fallback={<div className="py-12">Loading...</div>}>
          <SearchSection />
        </Suspense>
        <Categories />
        <Suspense fallback={<div className="py-12">Loading...</div>}>
          <FeaturedServices />
        </Suspense>
        <HowItWorks />
      </main>
      <Footer />
    </div>
  )
}
