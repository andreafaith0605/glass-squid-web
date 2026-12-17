# Web application handoff

**Purpose:** Help the next engineer understand the current web application, API boundary, configuration, and known implementation limits.

**Confidence note:** Reviewed against web 334507d, API e87082d, specs cfd18b4 on 2026-12-13. Source and tests were inventoried, not executed. No hosted deployment or live service was inspected; this document reports checked-in code, not production state.

**Historical status notice (2026-12-18):** The implementation observations in this handoff describe the repository review from 2026-12-13; they have not all been reverified. The current shared status is in `glass-squid-specs/Development/HANDOFF.md`. No new Web functionality is asserted here. In particular, the separately added Flask token verifier is not connected to Web or Flask routes.

## What exists

- Nuxt 4 / Vue 3 application with a landing page, legal pages, shared UI components, design tokens, and a browser-only cookie-consent composable.
- The server API proxy at server/api/[...path].ts permits only GET and POST /api/organizations. It forwards Authorization, Content-Type, and Idempotency-Key and injects two server-side proxy keys.
- The only automated web tests are composable tests for cookie consent. There are no app-auth, organization, API-proxy, financial, role, or fine-flow tests.

## Where work belongs

| Concern | Location |
|---|---|
| Nuxt app metadata, Vercel Nitro preset, runtime config, prerender rules | nuxt.config.ts |
| Pages | pages/index.vue and pages/legal/*.vue |
| Reusable UI | components/ui/*.vue |
| Global styles and design tokens | assets/css/main.css and assets/design/tokens.css |
| Cookie-consent state | composables/useCookieConsent.ts |
| API forwarding and allow-list | server/api/[...path].ts |
| Existing tests | tests/composables/useCookieConsent.test.ts |
| Dependencies, scripts, Node constraint | package.json, yarn.lock, .nvmrc, .yarnrc.yml |
| Server environment example | .env.example |
| Requirement trace and Android gates | TRACEABILITY.md and the cross-repository audit in specs |

## API boundary and identity

Browser calls go to the Nuxt server proxy. The API design document describes forwarding a verified Supabase access token, but the current Flask backend checks a static BEARER_TOKEN instead. Do not treat the proxy keys as user authentication: they only demonstrate that a request passed through a configured proxy. The Android app does not use this proxy and currently has no API client.

The proxy allow-list does not currently include auth, membership, category, transaction, receipt, dashboard, history, export, or fine endpoints. The organization API returns an empty list or placeholder creation result, so it is not yet a real product integration.

## Environment and deployment

nuxt.config.ts reads GLASS_SQUID_API_BASE, GLASS_SQUID_API_PROXY_KEY, GLASS_SQUID_WEB_PROXY_KEY, APP_URL, and CONTACT_EMAIL. The first three appear in .env.example; APP_URL and CONTACT_EMAIL do not. The API base and both proxy keys must remain server-only. No secret values belong in source, browser runtime config, logs, or this document.

package.json pins the package manager to Yarn 1.22.22 and requires Node 24.x. .yarnrc.yml selects node-modules linking. The Nuxt Nitro preset is Vercel and legal pages plus the home page are configured for prerendering. There is no checked-in deployment artifact or evidence of the deployed revision.

## Security, privacy, and copy risks

- Proxy keys are injected server-side, but end-user authorization depends on the API. Current static-token backend auth does not meet the specified user/session model.
- Cookie consent is stored in localStorage. The composable exposes analytics/marketing flags but no actual trackers are wired in the inspected code; the cookie policy describes possible third-party cookies and DNT behavior that is not evidenced by implementation.
- Privacy/legal text describes sign-in and product behaviors that are not implemented in these pages or the current API. The landing page includes numerical usage claims and compliance statements with no evidence in this repository. Treat them as copy needing product/legal verification, not as verified facts.
- The proxy forwards the browser Authorization header unchanged. Until the backend verifies a Supabase token and applies organization/role checks, no protected product data should be exposed through it.

## Handoff workflow

1. Read the specs cross-repository TRACEABILITY audit before adding a page or proxy route.
2. Define each route's request, response, error, role, organization scope, and privacy projection in the specs before adding it to the allow-list.
3. Keep credentials in server-only runtime config. Add newly read configuration names to .env.example and describe whether each is public or secret.
4. Add tests for proxy allow/deny, forwarded headers/body/query, and client loading/empty/error states as each contract becomes implemented.
5. Update TRACEABILITY.md alongside the pages, composables, proxy, tests, and API contract. Check the worktree first and preserve existing user edits.

## Current status

Historical note from the 2026-12-13 review: the shared-workspace Android repository had a pre-existing modification to `.idea/misc.xml`; no Web changes were present at that audit baseline. These statements are not a report of current working-tree status.

