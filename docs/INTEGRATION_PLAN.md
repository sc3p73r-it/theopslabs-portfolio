# INTEGRATION_PLAN.md — TheOpsLabs Website

## 1. Purpose
Plan safe, approval-gated integrations for TheOpsLabs website. No integrations are implemented or enabled in this phase.

## 2. Principles (Mandatory)
- No paid service, account creation, infrastructure, DNS, or deployment without explicit user authorization.
- No fake "message sent" / "delivery confirmed" behavior without a real configured backend.
- No secrets in repo. Use `.env.example` and secret managers/platform env settings only after approval.
- Prefer no-backend/static-first MVP; add integrations incrementally.

## 3. Contact / Inquiry Integration

### MVP Default (recommended)
- **Mode:** `not-configured` adapter.
- **Behavior:** form validates client-side; submit shows clear notice that online delivery is not configured and provides configured contact channels (email/Telegram/etc.) when available.
- **Cost/risk:** none.
- **Approval needed:** implementation approval only (no external service).

### Option A — Mailto fallback (no backend)
- Opens user's mail client with prefilled subject/body.
- Pros: zero cost, no secrets. Cons: depends on user mail client; not tracked.
- Env: none.

### Option B — Form provider (Formspree/Web3Forms/etc.)
- Client/server posts to provider endpoint.
- Pros: simple. Cons: third-party dependency/privacy/cost tiers.
- Env (example): `CONTACT_FORM_ENDPOINT`, `CONTACT_FORM_KEY` (server-side preferred).
- Requires: provider selection approval, privacy notice review, spam protection plan.

### Option C — Serverless endpoint (Cloudflare Worker / Next route on supported host)
- Pros: control, validation, spam controls. Cons: hosting/platform config, secrets.
- Env (example): `CONTACT_TO_EMAIL`, provider API key.
- Requires: hosting/infra approval.

### Data handling
- Collect only: name, email, company, service interest, message.
- Validate and rate-limit when backend exists.
- Do not log secrets or full sensitive payloads unnecessarily.

## 4. Analytics Integration
- **Default:** none.
- **Options (approval required):** Cloudflare Web Analytics (privacy-friendly), Plausible, GA4.
- Must document data collected and update privacy notice before enabling.
- Env (example): `NEXT_PUBLIC_ANALYTICS_ID` only if required.

## 5. Email Delivery Integration
- Not required for MVP if contact uses mailto/not-configured/provider.
- If approved later: Resend/SES/SMTP via server-side adapter.
- Env (example): `EMAIL_PROVIDER_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`.
- Never expose keys client-side.

## 6. CMS / Content Integration
- **MVP:** local typed content files (`src/content/*`).
- **Future (approval required):** MDX, headless CMS. Only if content volume/ownership needs justify complexity.

## 7. Hosting / CI/CD Integration
| Item | Default/Option | Approval |
|---|---|---|
| Hosting | Cloudflare Pages or suitable Next.js host; Vercel optional | Explicit user approval required |
| Domain/DNS | Not configured | Explicit approval required |
| CI | GitHub Actions (lint/typecheck/build) | Explicit approval required |
| CD/Deploy | Manual/approved workflow | Explicit approval required |

## 8. Environment Variables (planned `.env.example`)
```bash
# Site
NEXT_PUBLIC_SITE_URL=https://example.com

# Contact (optional; only if approved)
CONTACT_FORM_PROVIDER=none   # none|mailto|formspree|custom
CONTACT_FORM_ENDPOINT=
CONTACT_FORM_KEY=

# Analytics (optional; only if approved)
NEXT_PUBLIC_ANALYTICS_ENABLED=false
NEXT_PUBLIC_ANALYTICS_ID=
```
No real values committed.

## 9. Security & Privacy Requirements
- Validate all external input.
- Anti-spam (honeypot/rate limit/provider protection) when live form enabled.
- Least-privilege API tokens.
- No PII leakage in logs.
- HTTPS only in production.

## 10. Rollout Plan
1. Phase 4-6: implement UI with `not-configured` contact adapter.
2. Phase 7: implement only approved integrations.
3. Phase 8/9: security/perf/QA verification.
4. Phase 10: deployment docs; deploy only with explicit authorization.

## 11. Open Decisions
- Contact channel details (real email/Telegram/Facebook/LinkedIn).
- Contact delivery provider (if any).
- Hosting target and domain.
- Analytics yes/no and provider.
