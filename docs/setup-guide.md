# Setup Guide

## Prerequisites

- **Node.js** (v20+ recommended)
- **npm** (v10+ recommended)
- **Git**
- Optional for mobile testing: **Expo Go** on Android/iOS, or Android Studio / Xcode

## Installation

```bash
git clone https://github.com/bhartiaditya730-ux/smart-rental-app.git
cd smart-rental-app
npm install
```

## Environment Configuration

Copy `.env.example` to `.env` if you want to configure Supabase:

```bash
cp .env.example .env
```

Fill in your **public** Supabase client credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
```

> **Security Warning**: Expo bundles `EXPO_PUBLIC_*` variables into the client app. **Never** put your Supabase `service_role` key, database passwords, or private secrets in `.env`.

## Running the App

- **Web (localhost)**: `npm run web` (serves at `http://localhost:8081`)
- **Expo Dev Server**: `npm start`
- **Android**: `npm run android`
- **iOS**: `npm run ios` (macOS only)

## Validation

```bash
npx tsc --noEmit
npx expo config --type public
```
