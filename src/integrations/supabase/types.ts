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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      tln_admins: {
        Row: {
          added_by: string | null
          created_at: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          role?: string
          username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      tln_config: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      tln_contest_rewards: {
        Row: {
          contest_day: string
          created_at: string
          id: string
          invites: number
          notified_at: string | null
          rank: number
          reward: number
          tg_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contest_day: string
          created_at?: string
          id?: string
          invites: number
          notified_at?: string | null
          rank: number
          reward: number
          tg_id: number
          updated_at?: string
        }
        Update: {
          contest_day?: string
          created_at?: string
          id?: string
          invites?: number
          notified_at?: string | null
          rank?: number
          reward?: number
          tg_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tln_contest_rewards_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_crew: {
        Row: {
          bonus: number
          id: string
          image: string
          name: string
          price_gram: number | null
          sort: number
          tagline: string
          target: number | null
          unlock: string
        }
        ComputedFields: never
        Insert: {
          bonus?: number
          id: string
          image: string
          name: string
          price_gram?: number | null
          sort?: number
          tagline?: string
          target?: number | null
          unlock?: string
        }
        Update: {
          bonus?: number
          id?: string
          image?: string
          name?: string
          price_gram?: number | null
          sort?: number
          tagline?: string
          target?: number | null
          unlock?: string
        }
        Relationships: []
      }
      tln_gift_claims: {
        Row: {
          claimed_at: string
          gift_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          gift_id: string
          tg_id: number
        }
        Update: {
          claimed_at?: string
          gift_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tln_gift_claims_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "tln_gifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tln_gift_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_gifts: {
        Row: {
          amount: number
          claims: number
          created_at: string
          expires_at: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          claims?: number
          created_at?: string
          expires_at: string
          id?: string
          title: string
        }
        Update: {
          amount?: number
          claims?: number
          created_at?: string
          expires_at?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      tln_jobs: {
        Row: {
          created_at: string
          cursor: number
          error: string | null
          failed: number
          finished_at: string | null
          id: string
          kind: string
          payload: NonNullable<Json>
          sent: number
          slot_key: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor?: number
          error?: string | null
          failed?: number
          finished_at?: string | null
          id?: string
          kind: string
          payload?: NonNullable<Json>
          sent?: number
          slot_key: string
          status?: string
        }
        Update: {
          created_at?: string
          cursor?: number
          error?: string | null
          failed?: number
          finished_at?: string | null
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          sent?: number
          slot_key?: string
          status?: string
        }
        Relationships: []
      }
      tln_ledger: {
        Row: {
          amount: number
          created_at: string
          id: number
          reason: string
          ref: string | null
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: number
          reason: string
          ref?: string | null
          tg_id: number
        }
        Update: {
          amount?: number
          created_at?: string
          id?: number
          reason?: string
          ref?: string | null
          tg_id?: number
        }
        Relationships: []
      }
      tln_owned_crew: {
        Row: {
          acquired_at: string
          crew_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          crew_id: string
          tg_id: number
        }
        Update: {
          acquired_at?: string
          crew_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tln_owned_crew_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "tln_crew"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tln_owned_crew_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_owned_servers: {
        Row: {
          acquired_at: string
          expires_at: string | null
          id: string
          server_id: number
          source: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          expires_at?: string | null
          id?: string
          server_id: number
          source?: string
          tg_id: number
        }
        Update: {
          acquired_at?: string
          expires_at?: string | null
          id?: string
          server_id?: number
          source?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tln_owned_servers_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "tln_servers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tln_owned_servers_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_payments: {
        Row: {
          amount_gram: number
          created_at: string
          id: string
          item: string | null
          kind: string
          memo: string
          notified: boolean
          paid_at: string | null
          sender: string | null
          status: string
          tg_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount_gram: number
          created_at?: string
          id?: string
          item?: string | null
          kind: string
          memo: string
          notified?: boolean
          paid_at?: string | null
          sender?: string | null
          status?: string
          tg_id: number
          tx_hash?: string | null
        }
        Update: {
          amount_gram?: number
          created_at?: string
          id?: string
          item?: string | null
          kind?: string
          memo?: string
          notified?: boolean
          paid_at?: string | null
          sender?: string | null
          status?: string
          tg_id?: number
          tx_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tln_payments_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_players: {
        Row: {
          active_invites: number
          ads_day: string
          ads_today: number
          ads_total: number
          balance: number
          banned: boolean
          bot_blocked: boolean
          community_joined: boolean
          created_at: string
          crew_id: string
          first_name: string | null
          gram_spent: number
          invites: number
          lang: string | null
          last_ad_at: string | null
          last_checkin: string | null
          last_claim_at: string
          last_name: string | null
          last_seen_at: string
          mined_total: number
          pass_until: string | null
          photo_url: string | null
          ref_activated: boolean
          ref_earned: number
          referrer_id: number | null
          storage_hours: number
          streak: number
          tg_id: number
          turbo_stacks: number
          turbo_until: string | null
          username: string | null
          wallet: string | null
          tln_mult: number | null
        }
        ComputedFields: "tln_mult"
        Insert: {
          active_invites?: number
          ads_day?: string
          ads_today?: number
          ads_total?: number
          balance?: number
          banned?: boolean
          bot_blocked?: boolean
          community_joined?: boolean
          created_at?: string
          crew_id?: string
          first_name?: string | null
          gram_spent?: number
          invites?: number
          lang?: string | null
          last_ad_at?: string | null
          last_checkin?: string | null
          last_claim_at?: string
          last_name?: string | null
          last_seen_at?: string
          mined_total?: number
          pass_until?: string | null
          photo_url?: string | null
          ref_activated?: boolean
          ref_earned?: number
          referrer_id?: number | null
          storage_hours?: number
          streak?: number
          tg_id: number
          turbo_stacks?: number
          turbo_until?: string | null
          username?: string | null
          wallet?: string | null
        }
        Update: {
          active_invites?: number
          ads_day?: string
          ads_today?: number
          ads_total?: number
          balance?: number
          banned?: boolean
          bot_blocked?: boolean
          community_joined?: boolean
          created_at?: string
          crew_id?: string
          first_name?: string | null
          gram_spent?: number
          invites?: number
          lang?: string | null
          last_ad_at?: string | null
          last_checkin?: string | null
          last_claim_at?: string
          last_name?: string | null
          last_seen_at?: string
          mined_total?: number
          pass_until?: string | null
          photo_url?: string | null
          ref_activated?: boolean
          ref_earned?: number
          referrer_id?: number | null
          storage_hours?: number
          streak?: number
          tg_id?: number
          turbo_stacks?: number
          turbo_until?: string | null
          username?: string | null
          wallet?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tln_players_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_servers: {
        Row: {
          active: boolean
          duration_days: number | null
          family: number
          id: number
          level: number
          name: string
          price_gram: number | null
          rate_per_hour: number
          tint: string
          unlock: string
          unlock_target: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          duration_days?: number | null
          family: number
          id: number
          level: number
          name: string
          price_gram?: number | null
          rate_per_hour: number
          tint: string
          unlock?: string
          unlock_target?: number | null
        }
        Update: {
          active?: boolean
          duration_days?: number | null
          family?: number
          id?: number
          level?: number
          name?: string
          price_gram?: number | null
          rate_per_hour?: number
          tint?: string
          unlock?: string
          unlock_target?: number | null
        }
        Relationships: []
      }
      tln_task_claims: {
        Row: {
          claimed_at: string
          period: string
          reward: number
          task_id: string
          tg_id: number
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          period?: string
          reward?: number
          task_id: string
          tg_id: number
        }
        Update: {
          claimed_at?: string
          period?: string
          reward?: number
          task_id?: string
          tg_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tln_task_claims_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tln_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tln_task_claims_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
      tln_tasks: {
        Row: {
          active: boolean
          chat: string | null
          created_at: string
          created_by: number | null
          description: string
          icon: string
          id: string
          image_url: string | null
          kind: string
          reward: number
          sort: number
          target: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chat?: string | null
          created_at?: string
          created_by?: number | null
          description?: string
          icon?: string
          id?: string
          image_url?: string | null
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          chat?: string | null
          created_at?: string
          created_by?: number | null
          description?: string
          icon?: string
          id?: string
          image_url?: string | null
          kind?: string
          reward?: number
          sort?: number
          target?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      tln_withdrawals: {
        Row: {
          address: string
          amount: number
          created_at: string
          fee_payment_id: string
          id: string
          note: string | null
          processed_at: string | null
          processed_by: string | null
          status: string
          tg_id: number
          tx_hash: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          amount: number
          created_at?: string
          fee_payment_id: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          tg_id: number
          tx_hash?: string | null
        }
        Update: {
          address?: string
          amount?: number
          created_at?: string
          fee_payment_id?: string
          id?: string
          note?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          tg_id?: number
          tx_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tln_withdrawals_fee_payment_id_fkey"
            columns: ["fee_payment_id"]
            isOneToOne: true
            referencedRelation: "tln_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tln_withdrawals_tg_id_fkey"
            columns: ["tg_id"]
            isOneToOne: false
            referencedRelation: "tln_players"
            referencedColumns: ["tg_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      tln_ad_view: { Args: { _tg: number }; Returns: Json }
      tln_checkin: { Args: { _tg: number }; Returns: Json }
      tln_claim: { Args: { _tg: number }; Returns: Json }
      tln_claim_gift: { Args: { _gift: string; _tg: number }; Returns: Json }
      tln_claim_task: { Args: { _task: string; _tg: number }; Returns: Json }
      tln_contest_board: {
        Args: { _day: string }
        Returns: {
          invites: number
          player_id: number
          rank: number
        }[]
      }
      tln_credit: {
        Args: { _amt: number; _reason: string; _ref?: string; _tg: number }
        Returns: undefined
      }
      tln_econ: { Args: { d: number; k: string }; Returns: number }
      tln_fulfill_payment: {
        Args: { _pid: string; _sender: string; _tx: string }
        Returns: Json
      }
      tln_mult: {
        Args: {
          p: Omit<
            Database["public"]["Tables"]["tln_players"]["Row"],
            Database["public"]["Tables"]["tln_players"]["ComputedFields"]
          >
        }
        Returns: number
      }
      tln_pay_upline: {
        Args: {
          _amt: number
          _l1: number
          _l2: number
          _reason: string
          _tg: number
        }
        Returns: undefined
      }
      tln_pending_for: { Args: { _tg: number }; Returns: number }
      tln_process_withdraw: {
        Args: { _approve: boolean; _by: string; _id: string; _tx: string }
        Returns: Json
      }
      tln_register: {
        Args: {
          _first: string
          _lang: string
          _last: string
          _photo: string
          _ref: number
          _tg: number
          _username: string
        }
        Returns: Json
      }
      tln_request_withdraw: {
        Args: { _address: string; _amount: number; _fee: string; _tg: number }
        Returns: Json
      }
      tln_select_crew: { Args: { _crew: string; _tg: number }; Returns: Json }
      tln_settle_referral_contest: { Args: { _day: string }; Returns: number }
      tln_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      tln_today: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
