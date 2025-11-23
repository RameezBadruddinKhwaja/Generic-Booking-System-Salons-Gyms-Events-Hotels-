# System Architecture

## Overview

BookIt is a production-ready, full-stack booking system built with a modern, scalable architecture.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Browser    │  │    Mobile    │  │     API      │          │
│  │   (Next.js)  │  │  (Future)    │  │   Clients    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────┴────────────────────────────────────┐
│                    Application Layer                             │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Next.js 14 (App Router)                 │       │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │       │
│  │  │   Pages    │  │    API     │  │ Middleware │    │       │
│  │  │ Components │  │   Routes   │  │   (Auth)   │    │       │
│  │  └────────────┘  └────────────┘  └────────────┘    │       │
│  └──────────────────────────────────────────────────────┘       │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────┴────────────────────────────────────┐
│                     Service Layer                                │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   Supabase  │  │  AI Service  │  │   External   │           │
│  │   (Auth)    │  │   (FastAPI)  │  │   Services   │           │
│  └─────────────┘  └──────────────┘  └──────────────┘           │
│         │                │                    │                  │
│         │                │         ┌──────────┴──────────┐      │
│         │                │         │  • Stripe           │      │
│         │                │         │  • Google Calendar  │      │
│         │                │         │  • Twilio (SMS)     │      │
│         │                │         │  • Nodemailer       │      │
│         │                │         └─────────────────────┘      │
└─────────┴────────────────┴─────────────────────────────────────┘
          │                │
┌─────────┴────────────────┴─────────────────────────────────────┐
│                      Data Layer                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  PostgreSQL  │  │    Redis     │  │   Storage    │         │
│  │  (Supabase)  │  │   (Cache)    │  │  (Supabase)  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
```

## Key Components

### Frontend (Next.js)
- **Server Components**: For initial page loads and SEO
- **Client Components**: For interactive features
- **API Routes**: Serverless functions for backend logic
- **Middleware**: Authentication and route protection

### Backend Services
- **Supabase**: PostgreSQL database with RLS, Auth, and Storage
- **AI Service**: Python FastAPI for ML-powered features
- **Redis**: Caching and session storage
- **BullMQ**: Job queue for async tasks

### External Integrations
- **Stripe**: Payment processing and subscriptions
- **Google Calendar**: Two-way calendar synchronization
- **Twilio**: SMS notifications
- **Nodemailer**: Email delivery

## Data Flow

### Booking Creation Flow
```
User → Next.js Page → API Route → Validation (Zod)
    ↓
Database Check (availability) → Transaction Lock
    ↓
Create Booking → Trigger Payment → Send Notifications
    ↓
Update Calendar → Create Job for Reminders → Return Success
```

### Authentication Flow
```
User → Sign In/Up Form → Supabase Auth
    ↓
Create/Update Profile → Set Session Cookie
    ↓
Middleware Validates → Redirect to Dashboard
```

## Security Architecture

### Authentication & Authorization
- Supabase Auth with JWT tokens
- Row-Level Security (RLS) on all tables
- Role-based access control (Customer, Provider, Admin)
- Secure session management

### API Security
- Rate limiting per IP/user
- CSRF protection
- Input validation with Zod
- SQL injection prevention (parameterized queries)
- XSS protection (sanitization)

### Infrastructure Security
- HTTPS only
- Secure headers (CSP, HSTS, etc.)
- Environment variable protection
- Secret rotation support

## Database Schema

### Core Tables
```sql
profiles (users)
  ├── providers (businesses)
  │   ├── services (offerings)
  │   ├── staff (employees)
  │   └── availability_slots (schedule)
  ├── bookings (reservations)
  │   └── reviews (ratings)
  └── notifications (alerts)
```

### Key Relationships
- One user can be a customer, provider, or admin
- One provider can have many services and staff
- One staff can have many availability slots
- One booking references one service and optionally one staff
- Bookings are protected by database triggers for double-booking prevention

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Redis for distributed caching
- Queue system for async jobs
- CDN for static assets

### Database Optimization
- Indexed columns for common queries
- Materialized views for analytics
- Connection pooling
- Query optimization

### Caching Strategy
- API response caching (Redis)
- Static page caching (Next.js)
- Database query caching
- Image optimization (Next.js Image)

## Deployment Architecture

```
┌──────────────────────────────────────────────────┐
│                    Vercel                         │
│  ┌────────────────────────────────────────┐      │
│  │         Next.js Application            │      │
│  │  (Auto-scaled across edge network)     │      │
│  └────────────────────────────────────────┘      │
└────────────────┬─────────────────────────────────┘
                 │
    ┌────────────┼─────────────┐
    │            │             │
┌───┴────┐  ┌───┴────┐  ┌────┴────┐
│Supabase│  │ Render │  │  CDN    │
│Database│  │AI Service│ │(Static) │
└────────┘  └────────┘  └─────────┘
```

## Monitoring & Observability

### Logging
- Structured logging with Winston
- Error tracking (Sentry)
- API request logging
- Database query logging

### Metrics
- Application performance
- Database performance
- API response times
- Error rates

### Alerts
- Error rate threshold alerts
- Database connection alerts
- Payment failure alerts
- Uptime monitoring

## Future Architecture Enhancements

1. **Microservices**: Split into smaller services as needed
2. **Event Sourcing**: Track all state changes
3. **GraphQL**: Alternative API layer
4. **Real-time**: WebSocket support for live updates
5. **Multi-region**: Deploy across multiple regions
6. **Service Mesh**: Advanced service-to-service communication
