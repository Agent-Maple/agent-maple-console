# Agent Maple Console — Agent Rules

**Read this first.** This file tells AI agents how to work in this codebase.

## Commands

- **Dev server:** `npm run dev` (Vite)
- **Build:** `npm run build` (Vite → `dist/`)
- **Lint:** `npm run lint` (ESLint 9 flat config)
- **Test all:** `npm run test:ci` (Vitest, non-interactive)
- **Test watch:** `npm test` (Vitest, watch mode)
- **Test single file:** `npx vitest run src/path/to/__tests__/file.test.ts`
- **Preview static build:** `npm run preview`

CI runs: **lint → test:ci → build**.

## Architecture

React 19 SPA — management console for configuration and reporting (not real-time chat).

This repository is a **mock-only public demo**:
- No real backend API calls
- No AWS Cognito/Amplify auth
- No PostHog feature flag integration
- MSW mock handlers are always enabled in `src/main.jsx`
- Deployed to **GitHub Pages** via GitHub Actions

```
src/
├── api/            # API client and types used by the demo UI
├── app/            # AppProviders.jsx, AppRoutes.jsx (routing + context wiring)
├── components/     # Shared UI: Layout, Sidebar, AuthGuard, ErrorBoundary, etc.
├── config/         # Runtime config (runtimeConfig.ts)
├── contexts/       # React context providers (AuthContext.tsx)
├── featureFlags/   # Local static flag context/types (no PostHog)
├── features/       # Feature modules: auth, contacts, invitation, knowledge, organization,
│                   #   personality, projects, team — each with components/, __tests__/, utils
├── hooks/          # Custom hooks (useApiQuery)
├── mock/           # MSW setup + mock demo data
├── pages/          # Route-level page components (one per route)
├── services/       # Business logic services (threads, issues, knowledge, etc.)
├── test/           # Test setup (Vitest + Testing Library + jsdom)
└── utils/          # Shared utilities
```

**Key tech:**
- React 19 + React Router 7 + TanStack Query 5
- Vite 7 (build) + Vitest 2 (test) + jsdom (test env)
- TypeScript for services/API layer, JSX for pages/components (mixed .ts/.tsx/.jsx codebase)
- Mock Service Worker (MSW) for all in-app data
- GitHub Pages deployment (`.github/workflows/deploy.yml`)

## Conventions

### File naming
- Pages: `PascalCase.jsx` (e.g., `Knowledge.jsx`)
- Services: `camelCase.ts` (e.g., `projectFacade.ts`)
- Feature modules: `src/features/<name>/` with `components/`, `__tests__/`, and utility files
- Tests: colocated in `__tests__/` directories, named `<subject>.test.{ts,tsx,jsx}`

### Code style (enforced by ESLint)
- `eqeqeq: always` — no `==`
- `prefer-const` — use `const` over `let` when possible
- `no-var` — never use `var`
- `no-console` — use `verboseLogger` instead
- `object-shorthand: always`
- `prefer-template` — use template literals over concatenation
- Unused vars: prefix with `_` (e.g., `_error`)

### Commit messages
- Format: `type(scope): description` — often with emoji prefix
- Types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`
- Examples: `✨ feat(voice): display real phone number when configured`
- Examples: `🐛 fix(ui): show skeleton instead of UUID fallback`

### Testing
- Framework: Vitest + @testing-library/react + jsdom
- Setup: `src/test/setup.ts` (auto-cleanup, jest-dom matchers)
- Pattern: unit test services/utils in TS, component tests in JSX/TSX
- Add or update tests when behavior changes

## Before Any Work

1. **Read docs**: Start with `agent_docs/product/PRD.md` for requirements
2. **Check terminology**: Use `agent_docs/product/CORE_CONCEPTS.md` for domain terms
3. **Review constraints**: See `agent_docs/contributing/AGENT_RULES.md`
4. **Review testing**: See `agent_docs/contributing/TESTING.md`
5. **Tooling**: Use `mise` and `.tool-versions` to align Node versioning (20.19.0)
6. **Review and Update** `agent_docs/task.md`: One task at a time. Nested tasks/projects/initiatives encouraged. Outline the task, create a broken-down todo list. Take inventory of unfinished tasks. Remove completed tasks older than 1 month. Mark tasks requiring human intervention as complete.

## During Work

- Use correct terminology (Thread, Issue, Contact, Project, Organization)
- Follow the Industrial Navy design system (`agent_docs/product/BRAND.md`)
- Keep demo behavior mock-first and deterministic
- Add or update tests using Vitest (`agent_docs/contributing/TESTING.md`) when behavior changes
- When useful, add future work to `agent_docs/task.md`

## After Work (REQUIRED)

**Every agent action must include a docs review.** Ask yourself:
1. Did I learn something that should be documented?
2. Did I make a change that affects the PRD or architecture?
3. Are there outdated docs that contradict what I just did?
4. Always be refactoring content in agent_docs when there is an opportunity.
5. Update `agent_docs/task.md` — append YYYY-MM-DD to newly completed tasks, take inventory of unfinished tasks, infer broader projects/initiatives, remove completed tasks older than 1 month, mark human-intervention tasks as complete.
6. If any docs were updated, explain why.

If yes to any, **update the relevant doc**.

## Constraints

- **Mock-only demo:** do not reintroduce real API auth or analytics integrations.
- **No `console.log`** — use `verboseLogger` from `src/utils/verboseLogger.js`.
- **No `==`** — always use `===`.
- **CI must pass before merge** — lint, test:ci, build.
- **agent_docs/ is gitignored** — these are local-only docs, never committed.
- **Node 20.19.0** — do not change Node version without updating all related tooling/workflows in lockstep.
- **Don't import React** for JSX — the project uses the automatic JSX transform (`react/react-in-jsx-scope: off`).

## Docs Structure

```
agent_docs/
├── product/           # WHAT we're building
│   ├── PRD.md         # Requirements (source of truth)
│   ├── CORE_CONCEPTS.md
│   └── BRAND.md
├── architecture/      # HOW it's built
│   ├── BACKEND.md
│   └── HIERARCHY.md
└── contributing/      # HOW to contribute
    ├── AGENT_RULES.md
    ├── COPY_RULES.md
    └── TESTING.md
├── task.md            # Current task tracking
└── *.md               # Design/process docs (mockups, wireframes, audits, etc.)
```

## Key Terms (use consistently)

| Use This | Not This |
|----------|----------|
| Thread | conversation, chat |
| Issue | ticket, case |
| Contact | user (for external people) |
| Project | workspace, site |
| Organization | tenant, company |

## Quick Reference

- **Console purpose**: Configuration and reporting (not real-time chat)
- **Thread**: Contact + Issue mapping with conversation history
- **Issue**: Root cause linking multiple threads
- **Hierarchy**: User → Organization → Project → Threads/Issues

## Living Documentation

Docs should always reflect the current state of the system. If you find a discrepancy:
1. Fix the code if the doc is the intended behavior
2. Fix the doc if the code is the intended behavior
3. Ask the user if unclear

## Managing AGENTS.md Files

To regenerate or update all AGENTS.md files, run `/init-deep`.

### How it works

There is no automatic inheritance. AGENTS.md files are plain text — agents read whichever ones they find. Behavior varies by tool (some read only the nearest, some walk up to root, some read only root).

To compensate: every significant directory has its own AGENTS.md with directory-specific context, and a pointer line at the bottom: `See /AGENTS.md for project-wide rules.`

### Structure
- **Root `/AGENTS.md`** — project-wide rules: commands, architecture, conventions, constraints, workflow
- **Subdirectory AGENTS.md** — directory-specific context (purpose, key files, local conventions) + pointer to root

### Rules for maintaining
- **Every significant directory gets a file.** Significant = a directory where an agent creates or edits files. Skip `__tests__/`, `generated/`, `assets/`.
- **Keep them operational** — rules agents can follow, not documentation for humans.
- **Preserve existing rules when updating** — read first, then add.
- **When adding a new directory**, create its AGENTS.md immediately with purpose, key files, and the root pointer.
- **When adding a new convention or constraint**, add it to root. Only add to subdirectory files if the rule is scoped to that directory.
- **End every subdirectory file** with: `See /AGENTS.md for project-wide rules.` (or a more specific parent if relevant, e.g., `See src/api/AGENTS.md for API-layer rules.`)
