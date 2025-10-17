import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Course = {
  id: string;
  title: string;
  description: string;
  level: string;
  icon: string;
  order_index: number;
  created_at: string;
};

export type Topic = {
  id: string;
  course_id: string;
  title: string;
  description: string;
  content: string;
  order_index: number;
  created_at: string;
};

export type UserProgress = {
  id: string;
  user_id: string;
  topic_id: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'review';
  last_accessed: string;
  created_at: string;
};

export type ChatMessage = {
  id: string;
  user_id: string;
  topic_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
};
