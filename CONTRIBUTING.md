# Contributing to Smart Rental App

Thank you for your interest in contributing to **Smart Rental App**!

## Getting Started

1. Fork the repository and clone your fork locally.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```

## Development & Validation

Before opening a Pull Request, please ensure:
- TypeScript type-checking passes:
  ```bash
  npx tsc --noEmit
  ```
- Expo configuration is valid:
  ```bash
  npx expo config --type public
  ```
- The web app starts cleanly (`npm run web`) without runtime errors.
- No `.env` files, API keys, or secrets are committed.

## Pull Request Process

1. Use the provided Pull Request template.
2. Keep commits focused and descriptive.
3. Update documentation in `docs/` or `README.md` if your changes affect architecture or setup.
