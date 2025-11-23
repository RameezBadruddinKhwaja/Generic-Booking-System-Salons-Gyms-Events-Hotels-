export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          phone: string | null
          role: 'customer' | 'provider' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          role?: 'customer' | 'provider' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          role?: 'customer' | 'provider' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      providers: {
        Row: {
          id: string
          user_id: string
          business_name: string
          business_type: 'salon' | 'gym' | 'event' | 'hotel'
          description: string | null
          address: string
          city: string
          state: string
          zip_code: string
          country: string
          phone: string
          email: string
          website: string | null
          logo_url: string | null
          cover_image_url: string | null
          rating: number
          total_reviews: number
          is_verified: boolean
          is_active: boolean
          timezone: string
          currency: string
          tax_rate: number
          cancellation_policy: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          business_name: string
          business_type: 'salon' | 'gym' | 'event' | 'hotel'
          description?: string | null
          address: string
          city: string
          state: string
          zip_code: string
          country: string
          phone: string
          email: string
          website?: string | null
          logo_url?: string | null
          cover_image_url?: string | null
          rating?: number
          total_reviews?: number
          is_verified?: boolean
          is_active?: boolean
          timezone?: string
          currency?: string
          tax_rate?: number
          cancellation_policy?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          business_name?: string
          business_type?: 'salon' | 'gym' | 'event' | 'hotel'
          description?: string | null
          address?: string
          city?: string
          state?: string
          zip_code?: string
          country?: string
          phone?: string
          email?: string
          website?: string | null
          logo_url?: string | null
          cover_image_url?: string | null
          rating?: number
          total_reviews?: number
          is_verified?: boolean
          is_active?: boolean
          timezone?: string
          currency?: string
          tax_rate?: number
          cancellation_policy?: Json
          created_at?: string
          updated_at?: string
        }
      }
      services: {
        Row: {
          id: string
          provider_id: string
          name: string
          description: string | null
          category: string
          duration: number
          price: number
          currency: string
          image_url: string | null
          is_active: boolean
          max_capacity: number
          buffer_time: number
          requires_staff: boolean
          metadata: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          provider_id: string
          name: string
          description?: string | null
          category: string
          duration: number
          price: number
          currency?: string
          image_url?: string | null
          is_active?: boolean
          max_capacity?: number
          buffer_time?: number
          requires_staff?: boolean
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          provider_id?: string
          name?: string
          description?: string | null
          category?: string
          duration?: number
          price?: number
          currency?: string
          image_url?: string | null
          is_active?: boolean
          max_capacity?: number
          buffer_time?: number
          requires_staff?: boolean
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      staff: {
        Row: {
          id: string
          provider_id: string
          name: string
          email: string
          phone: string | null
          avatar_url: string | null
          specialties: string[]
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          provider_id: string
          name: string
          email: string
          phone?: string | null
          avatar_url?: string | null
          specialties?: string[]
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          provider_id?: string
          name?: string
          email?: string
          phone?: string | null
          avatar_url?: string | null
          specialties?: string[]
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      availability_slots: {
        Row: {
          id: string
          provider_id: string
          staff_id: string | null
          day_of_week: number
          start_time: string
          end_time: string
          is_recurring: boolean
          specific_date: string | null
          is_available: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          provider_id: string
          staff_id?: string | null
          day_of_week: number
          start_time: string
          end_time: string
          is_recurring?: boolean
          specific_date?: string | null
          is_available?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          provider_id?: string
          staff_id?: string | null
          day_of_week?: number
          start_time?: string
          end_time?: string
          is_recurring?: boolean
          specific_date?: string | null
          is_available?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          customer_id: string
          provider_id: string
          service_id: string
          staff_id: string | null
          booking_date: string
          start_time: string
          end_time: string
          status:
            | 'pending'
            | 'confirmed'
            | 'cancelled'
            | 'completed'
            | 'no_show'
          total_amount: number
          currency: string
          payment_status: 'pending' | 'paid' | 'refunded' | 'failed'
          payment_method: string | null
          payment_intent_id: string | null
          notes: string | null
          cancellation_reason: string | null
          metadata: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          customer_id: string
          provider_id: string
          service_id: string
          staff_id?: string | null
          booking_date: string
          start_time: string
          end_time: string
          status?:
            | 'pending'
            | 'confirmed'
            | 'cancelled'
            | 'completed'
            | 'no_show'
          total_amount: number
          currency?: string
          payment_status?: 'pending' | 'paid' | 'refunded' | 'failed'
          payment_method?: string | null
          payment_intent_id?: string | null
          notes?: string | null
          cancellation_reason?: string | null
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          customer_id?: string
          provider_id?: string
          service_id?: string
          staff_id?: string | null
          booking_date?: string
          start_time?: string
          end_time?: string
          status?:
            | 'pending'
            | 'confirmed'
            | 'cancelled'
            | 'completed'
            | 'no_show'
          total_amount?: number
          currency?: string
          payment_status?: 'pending' | 'paid' | 'refunded' | 'failed'
          payment_method?: string | null
          payment_intent_id?: string | null
          notes?: string | null
          cancellation_reason?: string | null
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          booking_id: string
          provider_id: string
          customer_id: string
          rating: number
          comment: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          booking_id: string
          provider_id: string
          customer_id: string
          rating: number
          comment?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          booking_id?: string
          provider_id?: string
          customer_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: 'email' | 'sms' | 'push'
          title: string
          message: string
          read: boolean
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'email' | 'sms' | 'push'
          title: string
          message: string
          read?: boolean
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'email' | 'sms' | 'push'
          title?: string
          message?: string
          read?: boolean
          metadata?: Json | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
