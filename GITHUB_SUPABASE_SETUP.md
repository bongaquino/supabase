# GitHub + Supabase Setup Guide

## Step 1: Create Supabase Project with GitHub

1. **Go to Supabase**: Visit [supabase.com](https://supabase.com)
2. **Sign in with GitHub**: Click "Sign in" → "Continue with GitHub"
3. **Authorize Supabase**: Allow Supabase to access your GitHub account
4. **Create New Project**: 
   - Click "New Project"
   - Choose your organization (usually your GitHub username)
   - Project Name: `supabase-sandbox` or `tom-collaboration-backend`
   - Database Password: Generate a strong password (save it!)
   - Region: Choose closest to you (US East recommended)
   - Click "Create new project"

## Step 2: Wait for Project Setup
- Project creation takes 2-3 minutes
- You'll see a progress indicator
- Once complete, you'll be redirected to your project dashboard

## Step 3: Get Your Credentials
1. **Go to Settings**: Click the gear icon → "API"
2. **Copy these values**:
   - Project URL: `https://your-project-ref.supabase.co`
   - Project API Key (anon/public): `eyJ...` (long string)
   - Service Role Key: `eyJ...` (longer string - keep this secret!)

## Step 4: Configure Your Local Environment
1. **Copy the environment template**:
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** with your actual credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-actual-service-role-key
   ```

## Step 5: Set Up Database Tables
1. **Go to SQL Editor** in your Supabase dashboard
2. **Run the setup script**: Copy and paste the contents of `SQL_SETUP.sql`
3. **Execute the script**: Click "RUN" to create all tables and policies

## Step 6: Test the Connection
Run the development server:
```bash
npm run dev
```

Your sandbox will be available at: http://localhost:3000

---

**Once you complete steps 1-3 above, let me know and I'll help you configure the environment and test everything!**
