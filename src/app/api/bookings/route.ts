import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { Database } from '@/types/database'
import { z } from 'zod'

const createBookingSchema = z.object({
  serviceId: z.string().uuid(),
  providerId: z.string().uuid(),
  staffId: z.string().uuid().optional(),
  bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  totalAmount: z.number().positive(),
  notes: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const supabase = createRouteHandlerClient<Database>({ cookies })

    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createBookingSchema.parse(body)

    // Check for conflicts using the database trigger
    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        customer_id: session.user.id,
        provider_id: validatedData.providerId,
        service_id: validatedData.serviceId,
        staff_id: validatedData.staffId || null,
        booking_date: validatedData.bookingDate,
        start_time: validatedData.startTime,
        end_time: validatedData.endTime,
        total_amount: validatedData.totalAmount,
        notes: validatedData.notes || null,
        status: 'pending',
        payment_status: 'pending',
      })
      .select()
      .single()

    if (error) {
      console.error('Booking error:', error)
      if (error.message.includes('conflicts')) {
        return NextResponse.json(
          { error: 'Time slot is no longer available' },
          { status: 409 }
        )
      }
      throw error
    }

    // Send notification (would be async in production)
    await supabase.from('notifications').insert({
      user_id: session.user.id,
      type: 'email',
      title: 'Booking Created',
      message: `Your booking for ${validatedData.bookingDate} has been created and is pending confirmation.`,
      metadata: { booking_id: booking.id },
    })

    return NextResponse.json({ booking }, { status: 201 })
  } catch (error) {
    console.error('Booking creation error:', error)
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const supabase = createRouteHandlerClient<Database>({ cookies })

    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    let query = supabase
      .from('bookings')
      .select(`
        *,
        service:services(*),
        provider:providers(*),
        staff:staff(*)
      `)
      .eq('customer_id', session.user.id)
      .order('booking_date', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data: bookings, error } = await query

    if (error) throw error

    return NextResponse.json({ bookings })
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}
