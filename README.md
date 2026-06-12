# Split Co-op

A community item-sharing mobile app built with React Native (Expo) and Supabase.

Phase 1 covers the core loop: sign up, post a listing, and browse what others are offering.

## Features

- **Authentication** — Sign up, log in, persistent sessions, log out
- **Home Feed** — Browse all community listings, newest first
- **Create Listing** — Post items with title and description
- **Listing Detail** — View full listing with poster name and date
- **Profile** — View your display name, email, and your listings

## Tech Stack

- React Native (Expo SDK 54)
- Expo Router (file-based navigation)
- Supabase (auth + PostgreSQL)
- React Context (auth state)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. In the SQL Editor, run the schema in [`supabase/schema.sql`](./supabase/schema.sql)
3. In **Authentication → Providers**, ensure Email is enabled
4. In **Authentication → Sign In / Providers → Email**, disable **Confirm email** for Phase 1 (users should be logged in immediately after sign up)
5. Copy your project URL and anon key from **Project Settings → API**

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run the app

```bash
npx expo start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR code with Expo Go.

## Project Structure

```
app/
  (auth)/          # Welcome, Sign Up, Login
  (tabs)/          # Home feed, Post, Profile
  listing/[id].tsx # Listing detail
components/        # Reusable UI components
context/           # AuthContext
lib/               # Supabase client, validations, utilities
supabase/          # Database schema
types/             # TypeScript types
```

## Screens

| Screen | Route |
|--------|-------|
| Welcome | `/(auth)/welcome` |
| Sign Up | `/(auth)/sign-up` |
| Log In | `/(auth)/login` |
| Home Feed | `/(tabs)` |
| Create Listing | `/(tabs)/post` |
| Profile | `/(tabs)/profile` |
| Listing Detail | `/listing/[id]` |
