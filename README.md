# RoundTable Questions

A simple, anonymous question submission app for round table discussions. Built with Next.js and Supabase.

## Features

- Anonymous question submission
- Real-time updates when new questions are added
- Clean, responsive UI
- Free hosting on Vercel + Supabase

## Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Once created, go to **Settings > API** to find your:
   - Project URL (`NEXT_PUBLIC_SUPABASE_URL`)
   - Anon/Public key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)

### 2. Create the Database Table

In your Supabase project, go to **SQL Editor** and run:

```sql
-- Create the questions table
CREATE TABLE questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read questions
CREATE POLICY "Anyone can read questions" ON questions
  FOR SELECT USING (true);

-- Allow anyone to insert questions (anonymous submissions)
CREATE POLICY "Anyone can insert questions" ON questions
  FOR INSERT WITH CHECK (true);

-- Enable realtime for the questions table
ALTER PUBLICATION supabase_realtime ADD TABLE questions;
```

### 3. Configure Environment Variables

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Install Dependencies & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add your environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Hosting**: Vercel (free tier)

## Cost

This setup is **completely free**:
- Vercel: Free tier for hobby projects
- Supabase: Free tier includes 500MB database, unlimited API requests
