# Folder Structure

```text
Smart_Rental_App/
├── App.tsx                       # Main application entry & 19 implemented screens
├── app.json                      # Expo configuration
├── babel.config.js               # Babel preset & @/ module-resolver alias
├── package.json                  # Dependencies & npm scripts
├── tailwind.config.js            # Tailwind theme tokens (NativeWind not installed)
├── tsconfig.json                 # Strict TypeScript config with @/* -> ./src/*
├── .env.example                  # Environment variable template (Supabase public keys)
├── .gitignore                    # Git ignore rules
├── LICENSE                       # MIT License
├── README.md                     # Project documentation
├── CHANGELOG.md                  # Release notes
├── CONTRIBUTING.md               # Contribution guidelines
├── CODE_OF_CONDUCT.md            # Community standards
├── SECURITY.md                   # Security policy & reporting
├── docs/                         # Technical documentation & Mermaid diagrams
│   ├── architecture.md
│   ├── database-design.md
│   ├── folder-structure.md
│   ├── setup-guide.md
│   ├── system-design.md
│   └── diagrams/
│       ├── application-flow.mmd
│       ├── authentication-flow.mmd
│       ├── database-er-diagram.mmd
│       ├── project-structure.mmd
│       └── system-architecture.mmd
├── screenshots/                  # Application screenshots directory
├── .github/                      # GitHub templates & CI workflow
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/ci.yml
│   └── PULL_REQUEST_TEMPLATE.md
└── src/
    ├── assets/                   # Reserved for images, icons, fonts
    ├── components/               # Reserved for reusable UI components
    ├── constants/                # strings.ts, theme.ts
    ├── data/                     # Mock datasets (tools, categories, orders, shops, users, reviews, addresses)
    ├── hooks/                    # Reserved for custom hooks
    ├── navigation/               # Reserved for modular navigation
    ├── screens/                  # Reserved for extracted screen modules
    ├── services/                 # supabase.ts
    ├── stores/                   # authStore.ts (Zustand)
    ├── types/                    # index.ts (TypeScript interfaces)
    └── utils/                    # Reserved for utility helpers
```

See [project-structure.mmd](./diagrams/project-structure.mmd) for the visual diagram.
