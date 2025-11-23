import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { Database } from '@/types/database'

export async function GET(request: Request) {
  try {
    const supabase = createRouteHandlerClient<Database>({ cookies })
    const { searchParams } = new URL(request.url)

    const providerId = searchParams.get('providerId')
    const date = searchParams.get('date')
    const duration = parseInt(searchParams.get('duration') || '60')

    if (!providerId || !date) {
      return NextResponse.json(
        { error: 'providerId and date are required' },
        { status: 400 }
      )
    }

    // Use the database function to get available slots
    const { data, error } = await supabase.rpc('get_available_slots', {
      p_provider_id: providerId,
      p_date: date,
      p_duration: duration,
    })

    if (error) throw error

    return NextResponse.json({ slots: data })
  } catch (error) {
    console.error('Error fetching availability:', error)
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    )
  }
}
