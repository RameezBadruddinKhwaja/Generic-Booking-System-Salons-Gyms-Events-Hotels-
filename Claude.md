# Generic Booking System (Salons, Gyms, Events, Hotels)

## Overview

Reusable booking engine suitable for salons, gyms, event venues, and hotels. Production-ready with Next.js, TypeScript, Express.js (Vercel-compatible), Supabase, Shadcn UI, and AI features for slot optimization and confirmations.

## Stack

* Next.js (App Router) + TypeScript
* Shadcn UI + Tailwind CSS
* Express.js backend (Vercel serverless-friendly)
* Supabase (Auth, Postgres, Storage)
* Python FastAPI for AI slot optimization and messaging

## Theme & UI

* Booking-first UX with clear calendar and slot selection
* Mobile-first, accessible components
* Provider dashboard for availability management

## Core Features

* Search availability by date/time/service
* Booking flow with extras and payments
* Provider dashboard (manage services, availability, staff)
* Calendar view and sync (Google Calendar)
* Reschedule & cancellations with rules
* Email/SMS notifications
* AI: suggest optimal slots, auto-confirmation message drafts

## Pages / Routes

* `/` — Search & services
* `/service/[id]` — Service detail
* `/book/[serviceId]` — Booking flow
* `/user/bookings` — My bookings
* `/provider/dashboard` — Provider tools
* `/admin` — Admin panel

## Database Schema (Supabase)

* `services`
* `providers`
* `availability_slots`
* `bookings`
* `customers`
* `notifications`
* `staff`

## Backend Structure (Vercel Compatible)

```
/api
  index.ts
  services.ts
  bookings.ts
  availability.ts
  provider.ts
  ai.ts
```

### Express Example

```
import express from 'express'
import serverless from 'serverless-http'

const app = express()
app.use(express.json())

app.post('/book', async (req, res) => {})

export const handler = serverless(app)
```

## Calendar Integration

* Google Calendar sync for provider availability and bookings
* iCal export for users

## AI Integration

### Python FastAPI

* `/suggest-slots` → recommend optimal booking times
* `/generate-confirmation` → draft confirmation messages

### AI Features

* Slot optimizer considering staff workload and popularity
* Auto-generated SMS/Email confirmations

## Deployment

* Next.js → Vercel
* Express API → Vercel Serverless
* AI microservice → Render/Railway
* Supabase → DB & Auth

## Environment Variables

* SUPABASE_URL
* SUPABASE_SERVICE_ROLE
* SUPABASE_ANON_KEY
* GOOGLE_CALENDAR_CREDENTIALS
* AI_API_URL
* AI_API_KEY

## Claude Tasks

* Scaffold calendar UI and availability logic
* Generate booking flow components and validation
* Create seed data for services and availability

## Production Checklist

* Prevent double-booking with transaction locks
* Sync reliability with calendar APIs
* Refund & cancellation policy implementation
* Rate limiting and security checks

---

File ready. Agla Inventory + POS chahye?
