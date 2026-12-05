# AGENTS.md — TheOpsLabs Website

## Project
- **Name:** TheOpsLabs official website
- **Root:** `/home/sc3pt3r/theopslabs-portfolio` (confirmed by inspection; user approved Phase 0 plan)
- **Status:** Phase 0 initialized (docs baseline). No application code yet.

## Source of Truth
- Follow the user-provided "TheOpsLabs – Official Website Development" brief.
- When requirements conflict or are unclear: ask a focused question if essential; otherwise choose a reasonable, reversible default and document it.

## Mandatory Workflow (every phase/task)
1. Understand requirements.
2. Inspect repository, docs, and relevant code before modifying.
3. Plan (objective, scope, affected files, risks, acceptance criteria, test strategy).
4. Present plan and **wait for explicit user approval** before implementation.
5. Implement only approved scope, incrementally.
6. Verify with actual executed checks.
7. Update docs / `PROJECT_PROGRESS.md`.
8. Report: what changed, files, test results, issues, next action.

**Never skip phases. Never assume approval. Approval of a plan != approval to deploy or run Git write operations.**

## Repository & Change Rules
- Inspect before editing; preserve existing user work.
- Make minimal, focused changes; no silent scope expansion.
- Do not delete existing functionality without justification.
- Do not create empty/boilerplate docs or files without purpose.
- Keep business/configurable content centralized (when code exists).
- Do not invent company history, testimonials, certifications, partnerships, contact details, client achievements, or stats.

## Git Governance (STRICT)
- **Never** commit, push, tag, release, force-push, rewrite history, or delete branches without explicit user authorization.
- Read-only git inspection (`status`, `diff`, `log`) is allowed when repo exists.
- Current state: not a git repository.

## Deployment & Cost Governance (STRICT)
- **Never** deploy, create cloud infra, change DNS, or incur paid-service costs without explicit user authorization.
- Document deployment/rollback before recommending deployment.
- Deployment approval is separate from implementation approval.

## Security
- Never expose/commit secrets, API keys, or credentials; provide `.env.example` when env vars are used.
- Validate external inputs; least privilege; secure defaults.
- Do not expose infrastructure details.

## Code Quality (when applicable)
- Next.js (App Router) + TypeScript strict + Tailwind CSS + Lucide icons (per brief).
- Reusable components; Server Components by default; Client Components only when needed.
- No unnecessary dependencies; avoid `any`; handle errors explicitly; accessible semantic HTML.
- Follow existing conventions once established.

## Verification (report actual results only)
- When code exists, run relevant checks: lint, `tsc --noEmit`, tests (if present), production build, responsive/accessibility/SEO review.
- Never claim a test passed unless executed.

## Branding / Assets
- Official TheOpsLabs logo must be used as-provided (no redesign/recolor/proportion changes). 
- **Blocker:** logo file path not yet provided in this session; place at `public/images/theopslabs-logo.webp` only after asset is supplied and approved.

## Communication
- Concise, factual. Start major tasks with objective/scope/plan. End with completion report.
- Use `path:line` for code references when relevant.
