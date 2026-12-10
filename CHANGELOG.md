# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.1.0] - 2026-12-11

### Added
- Real Supabase authentication integration in `src/stores/authStore.ts` (`login`, `register`, `verifyOtp`, `resendOtp`, `forgotPassword`, `updatePassword`, `logout`, `initializeAuth` with `onAuthStateChange`).
- `src/services/rentalService.ts` for Supabase listings/bookings queries and demo-mode fallback.
- `src/utils/validation.ts` for client-side input validation.
- PostgreSQL schema and Row Level Security (RLS) migration in `supabase/migrations/0001_initial_schema.sql`.
- Jest + `ts-jest` unit test suite (`src/__tests__/`) and `npm test` script, integrated into GitHub Actions CI.
- Responsive centered desktop/tablet shell (`maxWidth: 720`), `KeyboardAvoidingView`, loading/error states, and accessibility labels in `App.tsx`.

### Changed
- Aligned `expo` and `react-native` patch versions to Expo SDK 57 recommendations.
- Removed unused `tailwind.config.js` and `nativewind-env.d.ts` (app uses React Native `StyleSheet`).

## [1.0.0] - 2026-12-11

### Added
- Core Smart Rental application in `App.tsx` with 19 interactive screens.
- Web support via `react-native-web` and `react-dom` on Expo SDK 57.
- TypeScript strict configuration and `@/*` path alias resolution.
- Comprehensive repository documentation, Mermaid architecture diagrams, MIT License, security policy, and GitHub Actions CI workflow.
