# Hayag public website · LT6

Use Node.js 24 and Corepack with the pinned Yarn version.

```sh
corepack yarn install --frozen-lockfile
corepack yarn dev
corepack yarn test
corepack yarn typecheck
corepack yarn build
```

The public homepage and /legal/privacy, /legal/terms, /legal/cookies and /legal/data-deletion are prerendered. The default build targets Vercel. Use NITRO_PRESET=node-server for a standalone local build. No account or database is needed to read these pages.

## Before publication

- Set CONTACT_EMAIL to an approved, monitored team inbox before building. Without it the deletion link prepares only a subject and body. Confirm the recipient in the generated page before publishing.
- Confirm APP_URL (defaults to https://hayag-vsudcst.vercel.app) and the December 4, 2026 effective date inherited from the repository. Rebuild after changing public configuration.
- Have the responsible team review the terms, privacy wording, account verification, financial and audit record retention, deletion exceptions, response process and actual hosting logs. Confirm provider configuration and regions separately. These pages do not certify compliance.
- Verify the separate Flask deployment and Supabase migration status before claiming those services are operational.

## Sources and maintenance

See AGENTS.md for the policy update rule. The project sources in glass-squid-specs are Analysis/business-logic-v1.1.md, Design/auth-open-decisions.md, Development/migration/v1.0.0.sql and Design/UI/UX/design-system.md. Web tokens live in assets/design/tokens.css.

The consent composable is the sole persistence boundary for gs_cookie_consent. No server consent table is used. Review it with the notice, cookie page and tests before introducing any new storage.

## API proxy

Only GET and POST /api/organizations are allowed. Configure GLASS_SQUID_API_BASE, GLASS_SQUID_API_PROXY_KEY and GLASS_SQUID_WEB_PROXY_KEY on the server only. Never expose proxy keys in browser configuration or logs. The public pages do not call this endpoint.
