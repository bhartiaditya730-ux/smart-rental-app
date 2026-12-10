# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| `main` (1.0.x) | Yes |

## Environment & Credential Hygiene

- Never commit `.env` or any file containing credentials.
- Only `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` should be placed in client-side `.env` files.
- **Never** expose a Supabase `service_role` key, database password, or private signing key in `EXPO_PUBLIC_*` variables, as Expo bundles `EXPO_PUBLIC_*` variables into the client build.

## Reporting a Vulnerability

If you discover a security vulnerability, please do **not** open a public issue. Contact the maintainer directly via GitHub (`@bhartiaditya730-ux`) with:
- A description of the vulnerability and potential impact
- Steps to reproduce the issue
- Any suggested remediation if known
