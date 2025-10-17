/*
  # Physics Tutor Chatbot Database Schema

  ## Overview
  Creates a comprehensive database structure for a physics tutoring application with courses, topics, user progress tracking, and chat history persistence.

  ## New Tables

  ### 1. `courses`
  Stores available physics courses (High School Physics, Quantum Mechanics, etc.)
  - `id` (uuid, primary key) - Unique course identifier
  - `title` (text) - Course name (e.g., "High School Physics")
  - `description` (text) - Brief course overview
  - `level` (text) - Difficulty level (beginner, intermediate, advanced)
  - `icon` (text) - Icon name for UI display
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz) - Creation timestamp

  ### 2. `topics`
  Stores individual topics within each course
  - `id` (uuid, primary key) - Unique topic identifier
  - `course_id` (uuid, foreign key) - Reference to parent course
  - `title` (text) - Topic name (e.g., "Newton's Laws")
  - `description` (text) - Brief topic summary
  - `content` (text) - Detailed learning content
  - `order_index` (integer) - Display order within course
  - `created_at` (timestamptz) - Creation timestamp

  ### 3. `user_progress`
  Tracks which topics users have completed or marked for review
  - `id` (uuid, primary key) - Unique progress record identifier
  - `user_id` (uuid) - Reference to authenticated user
  - `topic_id` (uuid, foreign key) - Reference to topic
  - `status` (text) - Progress status (not_started, in_progress, completed, review)
  - `last_accessed` (timestamptz) - Last interaction timestamp
  - `created_at` (timestamptz) - Creation timestamp

  ### 4. `chat_history`
  Persists chat conversations for each topic session
  - `id` (uuid, primary key) - Unique message identifier
  - `user_id` (uuid) - Reference to authenticated user
  - `topic_id` (uuid, foreign key) - Reference to topic being discussed
  - `role` (text) - Message sender (user or assistant)
  - `content` (text) - Message content
  - `created_at` (timestamptz) - Message timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Public read access for courses and topics (educational content)
  - User progress and chat history restricted to authenticated users
  - Users can only access their own progress and chat history

  ## Important Notes
  1. Courses and topics are publicly readable to allow browsing before signup
  2. Progress tracking and chat history require authentication
  3. All user data is isolated by user_id with RLS policies
  4. Chat history enables conversation continuity across sessions
*/

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  level text NOT NULL DEFAULT 'beginner',
  icon text NOT NULL DEFAULT 'book-open',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create topics table
CREATE TABLE IF NOT EXISTS topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  content text NOT NULL DEFAULT '',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'not_started',
  last_accessed timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, topic_id)
);

-- Create chat_history table
CREATE TABLE IF NOT EXISTS chat_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  role text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for courses (public read)
CREATE POLICY "Anyone can view courses"
  ON courses FOR SELECT
  USING (true);

-- RLS Policies for topics (public read)
CREATE POLICY "Anyone can view topics"
  ON topics FOR SELECT
  USING (true);

-- RLS Policies for user_progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for chat_history
CREATE POLICY "Users can view own chat history"
  ON chat_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages"
  ON chat_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own chat history"
  ON chat_history FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_topics_course_id ON topics(course_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_topic_id ON user_progress(topic_id);
CREATE INDEX IF NOT EXISTS idx_chat_history_user_topic ON chat_history(user_id, topic_id);
CREATE INDEX IF NOT EXISTS idx_chat_history_created_at ON chat_history(created_at);