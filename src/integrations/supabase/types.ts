export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      artist_follows: {
        Row: {
          artist_id: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          artist_id: string
          created_at?: string
          user_id: string
        }
        Update: {
          artist_id?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_follows_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      artists: {
        Row: {
          bio: string | null
          created_at: string
          genre: string
          id: string
          image_url: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string | null
          name: string
          slug: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          genre: string
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          name: string
          slug?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          genre?: string
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          name?: string
          slug?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string
          table_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id: string
          table_name: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string
          table_name?: string
          user_id?: string
        }
        Relationships: []
      }
      bandishes: {
        Row: {
          antara_devanagari: string | null
          antara_translit: string | null
          created_at: string
          created_by: string | null
          id: string
          is_sample: boolean
          khayal_type: string
          laya: string
          mukhda_beat: number
          notes: string | null
          raag: string
          sthayi_devanagari: string | null
          sthayi_translit: string | null
          taal: string
          tempo_bpm: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          antara_devanagari?: string | null
          antara_translit?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_sample?: boolean
          khayal_type?: string
          laya?: string
          mukhda_beat?: number
          notes?: string | null
          raag: string
          sthayi_devanagari?: string | null
          sthayi_translit?: string | null
          taal: string
          tempo_bpm?: number
          title: string
          updated_at?: string
        }
        Update: {
          antara_devanagari?: string | null
          antara_translit?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_sample?: boolean
          khayal_type?: string
          laya?: string
          mukhda_beat?: number
          notes?: string | null
          raag?: string
          sthayi_devanagari?: string | null
          sthayi_translit?: string | null
          taal?: string
          tempo_bpm?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          amount: number
          attendee_email: string
          attendee_name: string
          created_at: string
          event_id: string
          id: string
          payment_method: string
          proof_of_payment_url: string | null
          status: string
          stripe_payment_id: string | null
          stripe_ticket_index: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          attendee_email: string
          attendee_name: string
          created_at?: string
          event_id: string
          id?: string
          payment_method?: string
          proof_of_payment_url?: string | null
          status?: string
          stripe_payment_id?: string | null
          stripe_ticket_index?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          attendee_email?: string
          attendee_name?: string
          created_at?: string
          event_id?: string
          id?: string
          payment_method?: string
          proof_of_payment_url?: string | null
          status?: string
          stripe_payment_id?: string | null
          stripe_ticket_index?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_stripe_payment_id_fkey"
            columns: ["stripe_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      circle_posts: {
        Row: {
          author_name: string | null
          body: string
          created_at: string
          id: string
          is_challenge_entry: boolean
          raag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          body: string
          created_at?: string
          id?: string
          is_challenge_entry?: boolean
          raag: string
          user_id: string
        }
        Update: {
          author_name?: string | null
          body?: string
          created_at?: string
          id?: string
          is_challenge_entry?: boolean
          raag?: string
          user_id?: string
        }
        Relationships: []
      }
      class_announcements: {
        Row: {
          class_id: string
          created_at: string
          id: string
          message: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          created_at?: string
          id?: string
          message: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          id?: string
          message?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_announcements_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      class_assignments: {
        Row: {
          bandish_id: string | null
          class_id: string
          created_at: string
          due_date: string | null
          exercise: string
          id: string
          instructions: string | null
          raag: string
          reference_id: string | null
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          bandish_id?: string | null
          class_id: string
          created_at?: string
          due_date?: string | null
          exercise: string
          id?: string
          instructions?: string | null
          raag: string
          reference_id?: string | null
          teacher_id: string
          title: string
        }
        Update: {
          bandish_id?: string | null
          class_id?: string
          created_at?: string
          due_date?: string | null
          exercise?: string
          id?: string
          instructions?: string | null
          raag?: string
          reference_id?: string | null
          teacher_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_assignments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      class_availability: {
        Row: {
          class_id: string
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          slot_duration_minutes: number
          start_time: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          slot_duration_minutes?: number
          start_time: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          slot_duration_minutes?: number
          start_time?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_availability_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      class_bookings: {
        Row: {
          availability_id: string | null
          booking_date: string
          class_id: string
          created_at: string
          end_time: string
          id: string
          is_recurring: boolean
          notes: string | null
          start_time: string
          status: string
          stripe_payment_id: string | null
          student_email: string
          student_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          availability_id?: string | null
          booking_date: string
          class_id: string
          created_at?: string
          end_time: string
          id?: string
          is_recurring?: boolean
          notes?: string | null
          start_time: string
          status?: string
          stripe_payment_id?: string | null
          student_email: string
          student_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          availability_id?: string | null
          booking_date?: string
          class_id?: string
          created_at?: string
          end_time?: string
          id?: string
          is_recurring?: boolean
          notes?: string | null
          start_time?: string
          status?: string
          stripe_payment_id?: string | null
          student_email?: string
          student_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_bookings_availability_id_fkey"
            columns: ["availability_id"]
            isOneToOne: false
            referencedRelation: "class_availability"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_bookings_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_bookings_stripe_payment_id_fkey"
            columns: ["stripe_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      class_invites: {
        Row: {
          class_id: string
          code: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          code?: string
          created_at?: string
        }
        Update: {
          class_id?: string
          code?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_invites_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: true
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      class_members: {
        Row: {
          class_id: string
          created_at: string
          display_name: string | null
          id: string
          invite_code: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          created_at?: string
          display_name?: string | null
          id?: string
          invite_code?: string | null
          user_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          display_name?: string | null
          id?: string
          invite_code?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_members_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      class_private_settings: {
        Row: {
          class_id: string
          created_at: string
          ical_url: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          created_at?: string
          ical_url?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          ical_url?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_private_settings_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: true
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      classes: {
        Row: {
          class_mode: string
          class_type: string
          contact_info: string | null
          created_at: string
          currency: string
          description: string | null
          genre: string
          group_schedule_day: number | null
          group_schedule_end_time: string | null
          group_schedule_time: string | null
          id: string
          image_url: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string | null
          max_capacity: number | null
          price: number | null
          price_cents: number | null
          recurring_schedule: string | null
          schedule_details: string | null
          skill_level: string
          slug: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_mode?: string
          class_type?: string
          contact_info?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          genre: string
          group_schedule_day?: number | null
          group_schedule_end_time?: string | null
          group_schedule_time?: string | null
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          max_capacity?: number | null
          price?: number | null
          price_cents?: number | null
          recurring_schedule?: string | null
          schedule_details?: string | null
          skill_level?: string
          slug?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_mode?: string
          class_type?: string
          contact_info?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          genre?: string
          group_schedule_day?: number | null
          group_schedule_end_time?: string | null
          group_schedule_time?: string | null
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          max_capacity?: number | null
          price?: number | null
          price_cents?: number | null
          recurring_schedule?: string | null
          schedule_details?: string | null
          skill_level?: string
          slug?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      community_preferences: {
        Row: {
          created_at: string
          over_13: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          over_13?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          over_13?: boolean
          user_id?: string
        }
        Relationships: []
      }
      event_artists: {
        Row: {
          artist_id: string
          created_at: string
          event_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          artist_id: string
          created_at?: string
          event_id: string
          id?: string
        }
        Update: {
          artist_id?: string
          created_at?: string
          event_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_artists_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_artists_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_discussions: {
        Row: {
          created_at: string
          event_id: string
          id: string
          message: string
          parent_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          message: string
          parent_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          message?: string
          parent_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_discussions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_discussions_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "event_discussions"
            referencedColumns: ["id"]
          },
        ]
      }
      event_guest_contacts: {
        Row: {
          created_at: string
          event_id: string
          guest_email: string
          guest_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          guest_email: string
          guest_name?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          guest_email?: string
          guest_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_guest_contacts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_schedule: {
        Row: {
          created_at: string
          description: string | null
          event_id: string
          id: string
          time: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_id: string
          id?: string
          time: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_id?: string
          id?: string
          time?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_schedule_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_volunteer_roles: {
        Row: {
          created_at: string
          description: string | null
          event_id: string
          id: string
          kind: string
          slots_filled: number
          slots_needed: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_id: string
          id?: string
          kind?: string
          slots_filled?: number
          slots_needed?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_id?: string
          id?: string
          kind?: string
          slots_filled?: number
          slots_needed?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_volunteer_roles_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_volunteer_signups: {
        Row: {
          created_at: string
          event_id: string
          id: string
          note: string | null
          quantity: number
          role_id: string
          updated_at: string
          user_id: string | null
          volunteer_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          note?: string | null
          quantity?: number
          role_id: string
          updated_at?: string
          user_id?: string | null
          volunteer_name: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          note?: string | null
          quantity?: number
          role_id?: string
          updated_at?: string
          user_id?: string | null
          volunteer_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_volunteer_signups_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_volunteer_signups_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "event_volunteer_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          artist_id: string | null
          confirmation_type: string | null
          created_at: string
          currency: string
          date: string
          flyer_url: string | null
          id: string
          image_url: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string | null
          notes: string | null
          payment_link: string | null
          price: number | null
          price_cents: number | null
          price_tiers: Json | null
          slug: string | null
          stripe_price_id: string | null
          stripe_product_id: string | null
          ticket_capacity: number | null
          time: string
          title: string
          updated_at: string
          use_stripe_checkout: boolean | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          artist_id?: string | null
          confirmation_type?: string | null
          created_at?: string
          currency?: string
          date: string
          flyer_url?: string | null
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          notes?: string | null
          payment_link?: string | null
          price?: number | null
          price_cents?: number | null
          price_tiers?: Json | null
          slug?: string | null
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          ticket_capacity?: number | null
          time: string
          title: string
          updated_at?: string
          use_stripe_checkout?: boolean | null
          user_id?: string | null
        }
        Update: {
          artist_id?: string | null
          confirmation_type?: string | null
          created_at?: string
          currency?: string
          date?: string
          flyer_url?: string | null
          id?: string
          image_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          notes?: string | null
          payment_link?: string | null
          price?: number | null
          price_cents?: number | null
          price_tiers?: Json | null
          slug?: string | null
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          ticket_capacity?: number | null
          time?: string
          title?: string
          updated_at?: string
          use_stripe_checkout?: boolean | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_posts: {
        Row: {
          audio_url: string | null
          category: string
          content: string
          created_at: string
          id: string
          image_url: string | null
          is_public: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          category?: string
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_url?: string | null
          category?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      organizer_payment_accounts: {
        Row: {
          charges_enabled: boolean
          created_at: string
          id: string
          onboarding_complete: boolean
          payouts_enabled: boolean
          requirements_due: boolean
          stripe_account_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          charges_enabled?: boolean
          created_at?: string
          id?: string
          onboarding_complete?: boolean
          payouts_enabled?: boolean
          requirements_due?: boolean
          stripe_account_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          charges_enabled?: boolean
          created_at?: string
          id?: string
          onboarding_complete?: boolean
          payouts_enabled?: boolean
          requirements_due?: boolean
          stripe_account_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      organizer_payment_methods: {
        Row: {
          accept_card: boolean
          accept_cash: boolean
          cashapp: string | null
          created_at: string
          id: string
          paypal: string | null
          updated_at: string
          user_id: string
          venmo: string | null
          zelle: string | null
        }
        ComputedFields: never
        Insert: {
          accept_card?: boolean
          accept_cash?: boolean
          cashapp?: string | null
          created_at?: string
          id?: string
          paypal?: string | null
          updated_at?: string
          user_id: string
          venmo?: string | null
          zelle?: string | null
        }
        Update: {
          accept_card?: boolean
          accept_cash?: boolean
          cashapp?: string | null
          created_at?: string
          id?: string
          paypal?: string | null
          updated_at?: string
          user_id?: string
          venmo?: string | null
          zelle?: string | null
        }
        Relationships: []
      }
      organizer_payments_public: {
        Row: {
          charges_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          charges_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          charges_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      parent_codes: {
        Row: {
          code: string
          created_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          created_at?: string
          student_id: string
        }
        Update: {
          code?: string
          created_at?: string
          student_id?: string
        }
        Relationships: []
      }
      parent_links: {
        Row: {
          code: string | null
          created_at: string
          id: string
          parent_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          created_at?: string
          id?: string
          parent_id: string
          student_id: string
        }
        Update: {
          code?: string | null
          created_at?: string
          id?: string
          parent_id?: string
          student_id?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          buyer_email: string | null
          buyer_name: string | null
          class_id: string | null
          created_at: string
          currency: string
          event_id: string | null
          fulfilled_at: string | null
          gross_amount: number
          id: string
          organizer_id: string
          payment_status: string
          platform_fee: number
          platform_fee_percent: number
          quantity: number
          refund_status: string
          refunded_amount: number
          stripe_checkout_session_id: string | null
          stripe_connected_account_id: string
          stripe_payment_intent_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          buyer_email?: string | null
          buyer_name?: string | null
          class_id?: string | null
          created_at?: string
          currency?: string
          event_id?: string | null
          fulfilled_at?: string | null
          gross_amount: number
          id?: string
          organizer_id: string
          payment_status?: string
          platform_fee: number
          platform_fee_percent: number
          quantity?: number
          refund_status?: string
          refunded_amount?: number
          stripe_checkout_session_id?: string | null
          stripe_connected_account_id: string
          stripe_payment_intent_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          buyer_email?: string | null
          buyer_name?: string | null
          class_id?: string | null
          created_at?: string
          currency?: string
          event_id?: string | null
          fulfilled_at?: string | null
          gross_amount?: number
          id?: string
          organizer_id?: string
          payment_status?: string
          platform_fee?: number
          platform_fee_percent?: number
          quantity?: number
          refund_status?: string
          refunded_amount?: number
          stripe_checkout_session_id?: string | null
          stripe_connected_account_id?: string
          stripe_payment_intent_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          default_currency: string
          id: boolean
          platform_fee_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          default_currency?: string
          id?: boolean
          platform_fee_percent?: number
          updated_at?: string
        }
        Update: {
          default_currency?: string
          id?: boolean
          platform_fee_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      practice_attempts: {
        Row: {
          assignment_id: string | null
          created_at: string
          details: NonNullable<Json>
          exercise: string
          id: string
          level: string
          notes_correct: number | null
          notes_total: number | null
          pitch_accuracy: number | null
          raag: string
          sa: string
          score: number | null
          stars: number | null
          system: string
          tip: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          exercise: string
          id?: string
          level?: string
          notes_correct?: number | null
          notes_total?: number | null
          pitch_accuracy?: number | null
          raag: string
          sa?: string
          score?: number | null
          stars?: number | null
          system?: string
          tip?: string | null
          user_id: string
        }
        Update: {
          assignment_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          exercise?: string
          id?: string
          level?: string
          notes_correct?: number | null
          notes_total?: number | null
          pitch_accuracy?: number | null
          raag?: string
          sa?: string
          score?: number | null
          stars?: number | null
          system?: string
          tip?: string | null
          user_id?: string
        }
        Relationships: []
      }
      practice_preferences: {
        Row: {
          settings: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          settings?: NonNullable<Json>
          user_id: string
        }
        Update: {
          settings?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      practice_recordings: {
        Row: {
          assignment_id: string | null
          audio_path: string | null
          class_id: string | null
          contour: NonNullable<Json>
          created_at: string
          duration_sec: number
          exercise: string
          id: string
          raag: string
          sa: string
          shared_with_teacher: boolean
          summary: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          audio_path?: string | null
          class_id?: string | null
          contour?: NonNullable<Json>
          created_at?: string
          duration_sec?: number
          exercise: string
          id?: string
          raag: string
          sa?: string
          shared_with_teacher?: boolean
          summary?: NonNullable<Json>
          user_id: string
        }
        Update: {
          assignment_id?: string | null
          audio_path?: string | null
          class_id?: string | null
          contour?: NonNullable<Json>
          created_at?: string
          duration_sec?: number
          exercise?: string
          id?: string
          raag?: string
          sa?: string
          shared_with_teacher?: boolean
          summary?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_recordings_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "class_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "practice_recordings_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          plan: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          plan?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          plan?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      raag_detections: {
        Row: {
          analysis: string
          confidence: string
          created_at: string
          id: string
          raag_name: string
          result: NonNullable<Json>
          source: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis: string
          confidence: string
          created_at?: string
          id?: string
          raag_name: string
          result?: NonNullable<Json>
          source?: string | null
          user_id: string
        }
        Update: {
          analysis?: string
          confidence?: string
          created_at?: string
          id?: string
          raag_name?: string
          result?: NonNullable<Json>
          source?: string | null
          user_id?: string
        }
        Relationships: []
      }
      raag_follows: {
        Row: {
          created_at: string
          raag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          raag: string
          user_id: string
        }
        Update: {
          created_at?: string
          raag?: string
          user_id?: string
        }
        Relationships: []
      }
      raag_suggestions: {
        Row: {
          created_at: string
          id: string
          reason: string | null
          request_id: string | null
          song_id: string | null
          status: string
          suggested_raag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason?: string | null
          request_id?: string | null
          song_id?: string | null
          status?: string
          suggested_raag: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string | null
          request_id?: string | null
          song_id?: string | null
          status?: string
          suggested_raag?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "raag_suggestions_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "song_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "raag_suggestions_song_id_fkey"
            columns: ["song_id"]
            isOneToOne: false
            referencedRelation: "songs"
            referencedColumns: ["id"]
          },
        ]
      }
      recording_comments: {
        Row: {
          at_seconds: number
          author_id: string
          body: string
          created_at: string
          id: string
          recording_id: string
        }
        ComputedFields: never
        Insert: {
          at_seconds?: number
          author_id: string
          body: string
          created_at?: string
          id?: string
          recording_id: string
        }
        Update: {
          at_seconds?: number
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          recording_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recording_comments_recording_id_fkey"
            columns: ["recording_id"]
            isOneToOne: false
            referencedRelation: "practice_recordings"
            referencedColumns: ["id"]
          },
        ]
      }
      site_content: {
        Row: {
          content: NonNullable<Json>
          id: string
          page_key: string
          title: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id?: string
          page_key: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: NonNullable<Json>
          id?: string
          page_key?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      song_request_votes: {
        Row: {
          created_at: string
          request_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          request_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          request_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "song_request_votes_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "song_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      song_requests: {
        Row: {
          artist: string | null
          created_at: string
          id: string
          requested_by: string
          song_id: string | null
          status: string
          title: string
          vote_count: number
        }
        ComputedFields: never
        Insert: {
          artist?: string | null
          created_at?: string
          id?: string
          requested_by: string
          song_id?: string | null
          status?: string
          title: string
          vote_count?: number
        }
        Update: {
          artist?: string | null
          created_at?: string
          id?: string
          requested_by?: string
          song_id?: string | null
          status?: string
          title?: string
          vote_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "song_requests_song_id_fkey"
            columns: ["song_id"]
            isOneToOne: false
            referencedRelation: "songs"
            referencedColumns: ["id"]
          },
        ]
      }
      songs: {
        Row: {
          added_by: string | null
          composer: string | null
          created_at: string
          film: string | null
          id: string
          language: string
          raag: string
          singer: string | null
          spotify_url: string | null
          system: string
          title: string
          verification: string
          why_fits: string | null
          youtube_query: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          composer?: string | null
          created_at?: string
          film?: string | null
          id?: string
          language?: string
          raag: string
          singer?: string | null
          spotify_url?: string | null
          system?: string
          title: string
          verification?: string
          why_fits?: string | null
          youtube_query?: string | null
        }
        Update: {
          added_by?: string | null
          composer?: string | null
          created_at?: string
          film?: string | null
          id?: string
          language?: string
          raag?: string
          singer?: string | null
          spotify_url?: string | null
          system?: string
          title?: string
          verification?: string
          why_fits?: string | null
          youtube_query?: string | null
        }
        Relationships: []
      }
      stripe_webhook_events: {
        Row: {
          id: string
          processed_at: string
          type: string
        }
        ComputedFields: never
        Insert: {
          id: string
          processed_at?: string
          type: string
        }
        Update: {
          id?: string
          processed_at?: string
          type?: string
        }
        Relationships: []
      }
      teacher_references: {
        Row: {
          audio_path: string | null
          class_id: string
          contour: NonNullable<Json>
          created_at: string
          duration_sec: number
          id: string
          raag: string
          sa: string
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          audio_path?: string | null
          class_id: string
          contour?: NonNullable<Json>
          created_at?: string
          duration_sec?: number
          id?: string
          raag: string
          sa?: string
          teacher_id: string
          title: string
        }
        Update: {
          audio_path?: string | null
          class_id?: string
          contour?: NonNullable<Json>
          created_at?: string
          duration_sec?: number
          id?: string
          raag?: string
          sa?: string
          teacher_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_references_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      bookings_organizer_view: {
        Row: {
          amount: number | null
          attendee_email: string | null
          attendee_email_masked: string | null
          attendee_name: string | null
          attendee_name_masked: string | null
          created_at: string | null
          event_id: string | null
          id: string | null
          payment_method: string | null
          proof_of_payment_url: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          attendee_email?: never
          attendee_email_masked?: never
          attendee_name?: never
          attendee_name_masked?: never
          created_at?: string | null
          event_id?: string | null
          id?: string | null
          payment_method?: string | null
          proof_of_payment_url?: never
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number | null
          attendee_email?: never
          attendee_email_masked?: never
          attendee_name?: never
          attendee_name_masked?: never
          created_at?: string | null
          event_id?: string | null
          id?: string | null
          payment_method?: string | null
          proof_of_payment_url?: never
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      cleanup_old_audit_logs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      fulfill_stripe_checkout: {
        Args: {
          _amount: number
          _booking_ids: string[]
          _currency: string
          _event_id: string
          _event_type: string
          _payment_intent: string
          _session_id: string
        }
        Returns: boolean
      }
      get_public_teacher_names: {
        Args: { _teacher_ids: string[] }
        Returns: {
          full_name: string
          user_id: string
        }[]
      }
      join_practice_class: {
        Args: { _code: string; _display_name?: string }
        Returns: string
      }
      link_practice_parent: { Args: { _code: string }; Returns: string }
      moderate_raag_suggestion: {
        Args: { _approve: boolean; _id: string }
        Returns: undefined
      }
      resolve_song_request: {
        Args: { _id: string; _raag: string; _why?: string }
        Returns: string
      }
      slugify: { Args: { _txt: string }; Returns: string }
      unique_slug: {
        Args: { _base: string; _id: string; _table: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "viewer" | "artist" | "organizer" | "admin" | "teacher"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["viewer", "artist", "organizer", "admin", "teacher"],
    },
  },
} as const
