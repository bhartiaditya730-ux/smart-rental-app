# Smart Rental App

A modern Smart Rental Application built with **Expo (SDK 57)**, **React Native**, **TypeScript**, and **Supabase**, designed to simplify equipment and property rental discovery, booking management, and user authentication across mobile and web platforms.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2057-000020?logo=expo)](https://expo.dev/)
[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react)](https://react.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.86.2-61DAFB?logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Zustand](https://img.shields.io/badge/State-Zustand-443E38)](https://zustand-demo.pmnd.rs/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3FCF8E?logo=supabase)](https://supabase.com/)

---

## 1. Project Overview

**Smart Rental App** is a cross-platform application targeting **Android**, **iOS**, and **Web** from a unified TypeScript codebase. The application provides an interactive rental marketplace and service-booking experience—covering catalog browsing, item details, rental duration & security deposit calculation, cart & checkout, order tracking, digital receipts, active/past rental management, return & damage reporting, and service provider booking.

---

## 2. Problem Statement

Traditional rental workflows—especially for tools, equipment, and short-term assets—rely on fragmented phone calls, manual paperwork, unclear security deposit terms, and lack real-time tracking for active rentals and returns. Customers and rental providers need a unified digital interface to browse availability, calculate transparent daily rates and deposits, book related services, and track rental lifecycles.

---

## 3. Project Objectives

- Provide a responsive, cross-platform UI for browsing, searching, and filtering rentable items and services.
- Offer transparent pricing with automatic daily rate and refundable security deposit calculations.
- Support end-to-end rental lifecycle screens (cart, checkout, order tracking, receipt, return, and damage reporting).
- Establish a clean, type-safe TypeScript architecture prepared for live **Supabase** authentication and PostgreSQL persistence.

---

## 4. Key Features (Verified)

### Implemented in `App.tsx` (19 Interactive Screens)
- **Home Dashboard (`home`)**: Featured listings, quick categories, and navigation entry points.
- **Search & Filter (`search`)**: Keyword search and category filtering across rental items.
- **Item Details (`detail`)**: Specifications, shop name, ratings, daily rate, security deposit, and add-to-cart actions.
- **Rental Cart (`cart`)**: Adjust rental days, review line items, and inspect deposit totals.
- **Checkout (`checkout`)**: Order summary, rental fee + security deposit breakdown, and confirmation.
- **Order Tracking (`tracking`) & Receipt (`receipt`)**: Track active order status and view itemized rental receipts.
- **Services Directory (`services`), Provider Details (`provider`), & Service Booking (`booking`)**: Browse verified service providers and book services.
- **User Account & Lifecycle**:
  - `profile`, `active` rentals, `past` rentals, `notifications`, `settings`, `support`
  - `return` flow and `damage` reporting
  - `login` screen UI

### Implemented & Integrated
- **Zustand Auth Store (`src/stores/authStore.ts`)**: Real Supabase Auth integration (`signInWithPassword`, `signUp`, `signOut`, `resetPasswordForEmail`, `verifyOtp`, `resend`, `getSession`, `onAuthStateChange`) with input validation, loading states, error handling, and graceful demo-mode fallback when `.env` is unconfigured.
- **Rental Service (`src/services/rentalService.ts`)**: Queries Supabase `properties` and `bookings` when configured, with labeled demo-mode fallback.
- **Database Migration & RLS (`supabase/migrations/0001_initial_schema.sql`)**: PostgreSQL schema for `profiles`, `properties`, `property_images`, `rental_applications`, `bookings`, `services`, and `notifications` with Row Level Security (RLS) policies (ready to apply to a Supabase project).

---

## 5. Technology Stack

| Category | Technology | Status |
| --- | --- | --- |
| **Frontend Framework** | Expo SDK 57 (`^57.0.0`), React `19.2.3`, React Native `0.86.2` | **Implemented** |
| **Web Runtime** | `react-native-web`, `react-dom` | **Implemented** |
| **Language** | TypeScript (`^5.3.3`, strict mode) | **Implemented** |
| **Navigation** | State-based screen router in `App.tsx` | **Implemented** |
| **Styling & UI** | React Native `StyleSheet`, `src/constants/theme.ts` | **Implemented** |
| **State Management** | Zustand (`src/stores/authStore.ts`) | **Implemented** (wired to Supabase Auth + `App.tsx`) |
| **Backend & Database** | Supabase (`@supabase/supabase-js`, `supabase/migrations/0001_initial_schema.sql`) | **Implemented** (requires `.env` & SQL migration apply on target Supabase project) |
| **Testing** | Jest + `ts-jest` (`src/__tests__/*.test.ts`) | **Implemented** (`npm test`) |
| **Dev & Build Tools** | Node.js, npm, Babel (`babel-preset-expo`, `module-resolver`), Metro Bundler, GitHub Actions | **Implemented** |

---

## 6. Application Screenshots

> Screenshots can be added to the [`screenshots/`](./screenshots/) directory as UI captures are finalized.

---

## 7. System Architecture

```mermaid
flowchart TB
    subgraph Client["Mobile & Web Client (Implemented)"]
        UI["UI Screens (App.tsx - 19 Screens)"]
        RN["Expo SDK 57 + React Native 0.86.2 + React 19.2.3"]
        Web["React Native Web + React DOM"]
        TS["TypeScript 5.3+ (Strict Mode)"]
        MockData["Static & Mock Data (App.tsx / src/data/*)"]
    end

    subgraph State["State Management (Scaffolded)"]
        Zustand["Zustand Store (src/stores/authStore.ts - Mock Auth)"]
    end

    subgraph Backend["Backend & Database (Configured / Planned)"]
        SupabaseClient["Supabase JS Client (src/services/supabase.ts - Configured)"]
        SupabaseAuth["Supabase Authentication (Planned)"]
        SupabaseDB["Supabase PostgreSQL (Planned)"]
    end

    UI --> RN
    RN --> Web
    UI --> MockData
    Zustand -. "Planned wiring" .-> UI
    Zustand -. "Planned integration" .-> SupabaseClient
    SupabaseClient -.-> SupabaseAuth
    SupabaseClient -.-> SupabaseDB
```

Detailed documentation and additional diagrams are available in [`docs/`](./docs/):
- [Architecture Overview](./docs/architecture.md)
- [System Design](./docs/system-design.md)
- [Database Design (Proposed)](./docs/database-design.md)
- [Mermaid Diagrams](./docs/diagrams/)

---

## 8. Project Folder Structure

```text
Smart_Rental_App/
├── App.tsx                  # Main application entry & 19 implemented screens
├── app.json                 # Expo app configuration
├── babel.config.js          # Babel preset & @/ alias resolver
├── package.json             # Dependencies & npm scripts
├── tailwind.config.js       # Tailwind theme configuration
├── tsconfig.json            # Strict TypeScript configuration
├── .env.example             # Public Supabase environment variable template
├── .github/                 # CI workflow, Issue & PR templates
├── docs/                    # Architecture, setup, database docs & .mmd diagrams
├── screenshots/             # App screenshots directory
└── src/
    ├── constants/           # App strings & theme tokens
    ├── data/                # Mock datasets
    ├── services/            # Supabase client configuration
    ├── stores/              # Zustand auth store (scaffolded)
    └── types/               # Shared TypeScript interfaces
```

See [Folder Structure Documentation](./docs/folder-structure.md) for full details.

---

## 9. Installation Instructions

```bash
# Clone the repository
git clone https://github.com/bhartiaditya730-ux/smart-rental-app.git
cd smart-rental-app

# Install dependencies
npm install
```

---

## 10. Environment Configuration

Create a `.env` file from `.env.example` (never commit `.env` to Git):

```bash
cp .env.example .env
```

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

> **Security Note**: Variables prefixed with `EXPO_PUBLIC_` are bundled into client builds. Never place Supabase `service_role` keys, database passwords, or private secrets in client environment variables.

---

## 11. Supabase Integration Instructions

1. Create a project on [Supabase](https://supabase.com/).
2. Copy your **Project URL** and **Anon Public Key** into `.env`.
3. The pre-configured client in [`src/services/supabase.ts`](./src/services/supabase.ts) automatically reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
4. Implement live auth and database queries in [`src/stores/authStore.ts`](./src/stores/authStore.ts) following the proposed schema in [`docs/database-design.md`](./docs/database-design.md).

---

## 12. How to Run the Application

### Web Development (Localhost)
```bash
npm run web
```
Starts Metro Bundler and serves the web application at `http://localhost:8081`.

### Expo Dev Server
```bash
npm start
```

### Android & iOS Development
```bash
# Android (requires Android Emulator or Expo Go on device)
npm run android

# iOS (macOS with Xcode Simulator or Expo Go on device)
npm run ios
```

---

## 13. Available npm Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm start` | `expo start` | Starts the Expo Metro Bundler |
| `npm run web` | `expo start --web` | Runs the app in the browser on localhost |
| `npm run android` | `expo start --android` | Launches on Android emulator/device |
| `npm run ios` | `expo start --ios` | Launches on iOS simulator/device |
| `npm test` | `jest` | Runs unit tests for validation, auth store, and rental service |

### Validation Commands
```bash
npx tsc --noEmit               # TypeScript type-checking
npx expo config --type public  # Validate Expo configuration
npx expo export --platform web # Build static web bundle
```

---

## 14. Development Roadmap

- [x] Core 19-screen UI & rental workflow in `App.tsx`
- [x] Expo SDK 57 + React Native Web local execution
- [x] Strict TypeScript configuration & dependency audit
- [x] Repository documentation, Mermaid diagrams, and GitHub Actions CI
- [ ] Wire `useAuthStore` (`src/stores/authStore.ts`) to `App.tsx` and live Supabase Auth
- [ ] Provision Supabase PostgreSQL tables and Row-Level Security (RLS) policies
- [ ] Modularize `App.tsx` screens into `src/screens/` and `src/components/`

---

## 15. Future Enhancements

- Real-time availability calendar and booking conflict checks
- Payment gateway integration for rental fees and refundable security deposits
- Push notifications for rental reminders and return confirmations
- Image upload support for item listings and damage reports

---

## 16. Contribution Guidelines

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before submitting a Pull Request.

---

## 17. License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 18. Author

**Aditya Vaibhav Bharti**
- GitHub: [@bhartiaditya730-ux](https://github.com/bhartiaditya730-ux)
- LinkedIn: [Aditya Bharti](https://www.linkedin.com/in/aditya-bharti-b41963373)
