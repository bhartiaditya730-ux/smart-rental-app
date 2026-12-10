# System Architecture

## Overview

`Smart_Rental_App` is a cross-platform mobile and web application built with **Expo SDK 57**, **React 19.2.3**, **React Native 0.86.2**, and **TypeScript**. It is structured to support Android, iOS, and Web from a single codebase.

## Implementation Status Matrix

| Layer | Technology | Status | Notes |
| --- | --- | --- | --- |
| **Client Runtime** | Expo SDK 57, React 19.2.3, React Native 0.86.2 | **Implemented** | Core runtime in `package.json` and `app.json` |
| **Web Support** | `react-native-web`, `react-dom` | **Implemented** | Runs locally via `npm run web` (`http://localhost:8081`) |
| **Language** | TypeScript (`strict: true`) | **Implemented** | Passes `npx tsc --noEmit` with 0 errors |
| **UI & Navigation** | `App.tsx` state-based screen router (19 screens) | **Implemented** | Responsive centered shell (`maxWidth: 720`), `KeyboardAvoidingView`, `StyleSheet` |
| **Styling** | React Native `StyleSheet` + `src/constants/theme.ts` | **Implemented** | Unused NativeWind config files removed |
| **State Management** | Zustand (`src/stores/authStore.ts`) | **Implemented** | Wired to Supabase Auth and `App.tsx` |
| **Backend Client** | `@supabase/supabase-js` (`src/services/supabase.ts`, `rentalService.ts`) | **Implemented** | Reads `EXPO_PUBLIC_SUPABASE_*`; falls back to labeled demo mode if `.env` is unset |
| **Database Schema** | `supabase/migrations/0001_initial_schema.sql` | **Migration Ready** | SQL & RLS policies written; apply to live Supabase project before production use |
| **Testing** | Jest + `ts-jest` (`src/__tests__/`) | **Implemented** | `npm test` runs validation, auth store, and rental service tests |

## Architecture Diagram

See [system-architecture.mmd](./diagrams/system-architecture.mmd) for the visual diagram.
