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
      achievements: {
        Row: {
          color: string | null
          criteria_type: string
          criteria_value: number
          description: string
          icon: string
          id: number
          is_active: boolean | null
          name: string
          points_reward: number | null
        }
        Insert: {
          color?: string | null
          criteria_type: string
          criteria_value: number
          description: string
          icon: string
          id?: number
          is_active?: boolean | null
          name: string
          points_reward?: number | null
        }
        Update: {
          color?: string | null
          criteria_type?: string
          criteria_value?: number
          description?: string
          icon?: string
          id?: number
          is_active?: boolean | null
          name?: string
          points_reward?: number | null
        }
        Relationships: []
      }
      challenge_attachments: {
        Row: {
          challenge_id: string | null
          file_name: string
          file_path: string
          file_size: number
          file_url: string
          id: number
          mime_type: string
          uploaded_at: string | null
          uploaded_by: string | null
        }
        Insert: {
          challenge_id?: string | null
          file_name: string
          file_path: string
          file_size: number
          file_url: string
          id?: number
          mime_type: string
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          challenge_id?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          file_url?: string
          id?: number
          mime_type?: string
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "challenge_attachments_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenge_stats"
            referencedColumns: ["challenge_id"]
          },
          {
            foreignKeyName: "challenge_attachments_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      challenges: {
        Row: {
          category: string
          created_at: string | null
          description: string
          difficulty: string
          file_url: string | null
          flag: string
          hints: Json | null
          id: string
          is_active: boolean
          points: number
          title: string
          updated_at: string | null
        }
        Insert: {
          category: string
          created_at?: string | null
          description: string
          difficulty: string
          file_url?: string | null
          flag: string
          hints?: Json | null
          id?: string
          is_active?: boolean
          points?: number
          title: string
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string
          difficulty?: string
          file_url?: string | null
          flag?: string
          hints?: Json | null
          id?: string
          is_active?: boolean
          points?: number
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      hints: {
        Row: {
          challenge_id: string | null
          created_at: string | null
          created_by: string | null
          hint_text: string
          id: number
          penalty_points: number | null
          updated_at: string | null
        }
        Insert: {
          challenge_id?: string | null
          created_at?: string | null
          created_by?: string | null
          hint_text: string
          id?: number
          penalty_points?: number | null
          updated_at?: string | null
        }
        Update: {
          challenge_id?: string | null
          created_at?: string | null
          created_by?: string | null
          hint_text?: string
          id?: number
          penalty_points?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          challenges_solved: number | null
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          location: string | null
          rank_position: number | null
          team_id: number | null
          total_points: number | null
          updated_at: string | null
          username: string
          website: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          challenges_solved?: number | null
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          is_active?: boolean | null
          location?: string | null
          rank_position?: number | null
          team_id?: number | null
          total_points?: number | null
          updated_at?: string | null
          username: string
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          challenges_solved?: number | null
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          location?: string | null
          rank_position?: number | null
          team_id?: number | null
          total_points?: number | null
          updated_at?: string | null
          username?: string
          website?: string | null
        }
        Relationships: []
      }
      submissions: {
        Row: {
          attempt_number: number
          challenge_id: string
          created_at: string | null
          id: string
          is_correct: boolean
          points_awarded: number | null
          submitted_at: string | null
          submitted_flag: string
          user_id: string
        }
        Insert: {
          attempt_number?: number
          challenge_id: string
          created_at?: string | null
          id?: string
          is_correct?: boolean
          points_awarded?: number | null
          submitted_at?: string | null
          submitted_flag: string
          user_id: string
        }
        Update: {
          attempt_number?: number
          challenge_id?: string
          created_at?: string | null
          id?: string
          is_correct?: boolean
          points_awarded?: number | null
          submitted_at?: string | null
          submitted_flag?: string
          user_id?: string
        }
        Relationships: []
      }
      teams: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: number
          invite_code: string
          is_active: boolean | null
          max_members: number | null
          name: string
          slug: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: number
          invite_code?: string
          is_active?: boolean | null
          max_members?: number | null
          name: string
          slug: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: number
          invite_code?: string
          is_active?: boolean | null
          max_members?: number | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string | null
          email: string
          id: string
          role: string
          updated_at: string | null
          username: string
        }
        Insert: {
          created_at?: string | null
          email: string
          id: string
          role?: string
          updated_at?: string | null
          username: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          role?: string
          updated_at?: string | null
          username?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard: {
        Row: {
          email: string | null
          id: string | null
          last_solve_at: string | null
          solved_challenges: number | null
          total_points: number | null
          username: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      apply_hint_penalty: {
        Args: { penalty_points: number; user_id: string }
        Returns: undefined
      }
      get_user_total_points: { Args: { user_uuid: string }; Returns: number }
      manual_refresh_leaderboard: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: {}
  }
}
