# Web traceability audit

**Purpose:** Map finalized business requirements to current web routes, data/API contracts, security behavior, and tests; use with the master audit before implementing web or Android clients.

**Confidence note:** Reviewed web 334507d, API e87082d, specs cfd18b4 on 2026-12-13. Tests were inventoried, not run. No deployed environment was inspected. The master requirement IDs are defined in the specs repository cross-repository audit.

**Historical status notice (2026-12-18):** The implementation and test observations below are a snapshot from 2026-12-13, not a fresh Web audit. No new Web functionality is asserted by this notice. The separately added Flask Supabase token verifier is not connected to Web routes or Flask middleware. Use `glass-squid-specs/Development/HANDOFF.md` for current cross-repository LT8 status.

Master requirement matrix: https://github.com/andreafaith0605/glass-squid-specs/blob/main/Development/TRACEABILITY.md

## Requirement-to-web mapping

| Requirement IDs | Current web implementation | API/data contract | Security behavior and gap | Existing tests |
|---|---|---|---|---|
| R01, R22, R23 | No login, logout, Google callback, or account-linking UI. Supabase Auth client dependency/config was not found. | Auth/account mapping is only specified in specs. | No client sign-in boundary exists. The API uses a static bearer token, not a verified Supabase session or school-domain identity. | None for auth or account linking. |
| R02, R03, R21, R24 | No organization picker, admin membership UI, role switcher, or no-organization screen. | server/api/[...path].ts allows GET/POST /api/organizations. | Two proxy keys protect the proxy path but do not establish a user or role. API list/create handlers are stubs; membership scope is not enforced. | No proxy or org tests in web. API has paging/stub tests only. |
| R04–R08, R10, R13–R20 | No category, transaction, review, export, or fine pages/composables. | No corresponding web-to-API routes are allow-listed. Schema definitions exist in specs only. | No UI authorization, tenant filtering, fine redaction, receipt privacy, or state handling can be verified. These checks must remain on the server when built. | None for product workflows. |
| R09, R11, R12 | No dashboard, signed-receipt view, or history page. | SQL has dashboard/category-budget/fine-state views and audit tables; no web/API read contract. | A server must scope views and redact fine/audit data by role. No such serializer is implemented. | None. |
| Cookie preferences (not a numbered MVP finance requirement) | composables/useCookieConsent.ts and footer UI persist consent in localStorage. | No server sync contract; syncWithServer is a placeholder. | Only necessary preference storage is active in inspected code; no evidence connects opt-in flags to trackers. Policy statements about optional cookies, expiration, DNT, and auth cookies need reconciliation. | tests/composables/useCookieConsent.test.ts covers defaults, loading, accept/reject, category toggles, and manager visibility. |
| Landing and legal copy | pages/index.vue, pages/legal/*.vue. | No contract. Nuxt config supplies public app URL/contact/effective date. | Usage counts, DPA compliance wording, cookie behavior, and product-operation descriptions are not verified by the source implementation. Obtain owner/legal review before representing them as operational guarantees. | No content/claim verification tests. |

## Proxy contract observed

| Method/path | Browser-visible route | Forwarded request data | Upstream behavior |
|---|---|---|---|
| GET /api/organizations | Same-origin Nuxt server route | Authorization, query string; injected API and web proxy headers | Flask handler returns an empty organization collection with pagination. |
| POST /api/organizations | Same-origin Nuxt server route | Authorization, Content-Type, Idempotency-Key, raw body; injected API and web proxy headers | Flask handler validates simple object/batch shape but returns placeholder UUIDs; no database write occurs. |

Other paths or methods return 404 in the proxy. Upstream fetch exceptions are not mapped to a product error envelope in the current handler. The proxy returns only upstream content type and status/body; callers should not assume additional response headers are forwarded.

## Environment and dependency documentation gaps

| Name | Read at | Listed in web .env.example? | Handling/concern |
|---|---|---|---|
| GLASS_SQUID_API_BASE | nuxt.config.ts server runtime config | Yes | Server-only upstream base URL. |
| GLASS_SQUID_API_PROXY_KEY | nuxt.config.ts, injected in proxy | Yes | Secret; never expose to browser. |
| GLASS_SQUID_WEB_PROXY_KEY | nuxt.config.ts, injected in proxy | Yes | Secret; never expose to browser. |
| APP_URL | nuxt.config.ts public runtime config | No | Document its deployment use and validate its public URL before relying on it. |
| CONTACT_EMAIL | nuxt.config.ts public runtime config | No | Example fallback exists; document the deployment override. |

package.json and lock/config files establish Nuxt 4, Vue 3, Yarn Classic, and Node 24.x. The current privacy pages mention Supabase/Google auth storage, but the web dependency/config inventory does not show an auth SDK or Supabase URL/key.

## Risks and later acceptance conditions

- Do not add product pages against the current stub organization API. First define contracts and server authorization in specs; otherwise the client can make placeholder behavior appear authoritative.
- Before any web route handles product data, an integration test must prove that missing/invalid session, wrong organization, inactive membership, and insufficient role are denied by the API even when the caller bypasses the browser UI.
- Before exposing finance views, tests must verify that unrelated members receive no fined-student identity, payee, reference number, receipt path, or raw audit JSON.
- For Android milestones M0–M5 and measurable product acceptance conditions, use the master audit. Web must share those API response semantics and access tests rather than inventing client-specific behavior.
- Cookie policy claims should match actual browser storage and loaded third-party scripts. For every optional category, automated tests should prove its tracker remains disabled until consent and stops after withdrawal.

