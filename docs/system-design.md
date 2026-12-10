# System Design

## Client-Side Design

The current application entry point is `App.tsx` (via `node_modules/expo/AppEntry.js`), which manages:
- **Screen Navigation**: State-driven navigation across 19 screens (`home`, `search`, `detail`, `cart`, `checkout`, `tracking`, `receipt`, `services`, `provider`, `booking`, `profile`, `active`, `past`, `notifications`, `settings`, `support`, `return`, `damage`, `login`).
- **Catalog & Booking State**: Local React state for tool/equipment browsing, cart items, rental duration, security deposit calculation, service booking, and order tracking.
- **Data Layer**: Currently powered by static datasets inside `App.tsx` and mock data modules in `src/data/` (`mock-tools.ts`, `mock-categories.ts`, `mock-orders.ts`, `mock-shops.ts`, `mock-reviews.ts`, `mock-addresses.ts`, `mock-users.ts`).

## Modularization & Planned Backend Integration

- **State Store (`src/stores/authStore.ts`)**: Defines the `useAuthStore` Zustand store (`login`, `register`, `verifyOtp`, `resendOtp`, `forgotPassword`, `logout`) currently using mock async responses with comments marking future Supabase integration.
- **Supabase Service (`src/services/supabase.ts`)**: Initializes `createClient` with `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` (`autoRefreshToken: true`, `persistSession: true`, `detectSessionInUrl: false`).

## Application & Authentication Flows

- Application Flow: [application-flow.mmd](./diagrams/application-flow.mmd)
- Authentication Flow: [authentication-flow.mmd](./diagrams/authentication-flow.mmd)
