# System Architecture

## Overview

`Smart_Rental_App` is a cross-platform mobile and web application built with **Expo SDK 57**, **React 19.2.3**, **React Native 0.86.2**, and **TypeScript**. It is structured to support Android, iOS, and Web from a single codebase.

## Implementation Status Matrix

| Layer | Technology | Status | Notes |
| --- | --- | --- | --- |
| **Client Runtime** | Expo SDK 57, React 19.2.3, React Native 0.86.2 | **Implemented** | Core runtime in `package.json` and `app.json` |
| **Web Support** | `react-native-web`, `react-dom` | **Implemented** | Runs locally via `npm run web` (`http://localhost:8081`) |
| **Language** | TypeScript (`^5.3.3`, `strict: true`) | **Implemented** | Passes `npx tsc --noEmit` with 0 errors |
| **UI & Navigation** | `App.tsx` state-based screen router (19 screens) | **Implemented** | Uses React `useState` / `useMemo` and `StyleSheet` |
| **Styling** | React Native `StyleSheet` + `src/constants/theme.ts` | **Implemented** | `tailwind.config.js` & `nativewind-env.d.ts` are configured, but `nativewind` is not installed |
| **State Management** | Zustand (`src/stores/authStore.ts`) | **Scaffolded** | Dependency installed; store implements mock auth actions, not yet wired to `App.tsx` |
| **Backend Client** | `@supabase/supabase-js` (`src/services/supabase.ts`) | **Configured** | Reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` |
| **Auth & Database** | Supabase Auth & PostgreSQL | **Planned** | No live Supabase tables or auth calls wired yet |

## Architecture Diagram

See [system-architecture.mmd](./diagrams/system-architecture.mmd) for the visual diagram.
