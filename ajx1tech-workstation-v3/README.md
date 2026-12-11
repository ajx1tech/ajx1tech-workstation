# AJX Workstation v3

Monochrome Arch/Hyprland-inspired portfolio, extended from v2. Existing project, experience, skill and achievement records are retained. The new ASCII portrait is generated from the owner-supplied image, not a stock avatar. No database or paid API required.

## Run locally (Windows PowerShell)

Use Node.js 22.16+ (prefer latest supported 22 LTS or 24 LTS). Extract this ZIP into a new folder, open that folder in VS Code and run in its integrated PowerShell terminal:

```powershell
node -v
npm install
npm run dev
```

Open http://localhost:3000. Stop with Ctrl+C. Before deployment run:

```powershell
npm run test:logic
npm run typecheck
npm run build
npm start
```

Dependencies are declared in package.json; node_modules and lockfile are not bundled because the build environment could not access npm. `npm install` will generate package-lock.json. Commit it. The app uses Next.js 16.x, React 19.x and TypeScript; all enhancements use native SVG/Canvas/CSS/React without extra animation or graph dependencies. Check npm audit and current security advisories before deployment.

## v3 features

- Four shareable virtual desktops: `/workspace/research`, `/workspace/development`, `/workspace/security`, `/workspace/quant`; Alt+0 returns home, Alt+1–4 selects desktops. Browser/OS keyboard shortcuts may take precedence; the workspace bar always works.
- Ctrl+K command palette, directory navigation, project search and terminal commands. Try `workspace research`, `graph`, `github`, `vault`, `resume`, `theme light`, `open arbitr`.
- Clickable knowledge graph with project, skill, experience and achievement nodes, explicit evidence links and a keyboard-accessible select control.
- Six architecture explorers derived from the existing project descriptions (not independent code audits). navismart has no supplied architecture.
- Evidence vault with all three supplied Google Drive folder URLs, plus resume link and optional embedded preview. Review Drive sharing permissions in an incognito window; each public document must be safe to publish. The folders were not inspected and the app does not pretend individual documents were verified.
- Optional simulated startup sequence; click Replay startup, or skip. No mandatory loading gate. The particle engine respects browser reduced-motion preferences and offers a pause control.
- Dark and white themes; neon confined to subtle background motion and terminal swatches. ASCII art stays legible in both themes.

## Public GitHub discovery

The live API uses the fixed profile `ajx1tech`. `/api/github` retrieves public owned repositories (including forks, explicitly marked), and recent public events. The profile page exposes every retrieved repo in a searchable index. Open a repository to retrieve its README and extract explicitly labelled HTTPS live/demo/video links and its GitHub homepage field. Existing case-study pages use strict normalized names and existing source URLs to locate corresponding repositories; ambiguous names are not automatically attributed. Collaborative repos not owned by this account need explicit links in `data/site.ts`. README heuristics may miss unlabelled or unusual links; check the source README. Extracted URLs are not independently availability-tested.

Without a token, the heatmap is a sample of recent public events, NOT a full commit/contribution calendar. It is labelled accordingly; missing data is never replaced by fabricated statistics. With an optional server-side token, the GraphQL contribution calendar is requested. To avoid exposing private contribution information, use a token from a separate account with public-only access and review the displayed calendar. GitHub rate limits and network errors are handled; no GitHub token is exposed to client code. Cache intervals are 30–60 minutes for GET requests and CDN caching is used for responses.

### Scan every public repository README in one batch

```powershell
npm run sync:github
```

This writes `data/github-snapshot.json` (public repo metadata and extracted links only). Review the generated JSON before committing; it provides fallback data during outages. Run again if GitHub rate limits interrupt discovery. An unsuccessful initial list fetch preserves the previous snapshot; partial README scans are reported. The supplied snapshot is intentionally empty because GitHub access was blocked here. Do not publish a snapshot after a repository becomes private; remove its entries and redeploy.

Optional token for local sync (PowerShell, current terminal only):

```powershell
$env:GITHUB_TOKEN = 'YOUR_READ_ONLY_TOKEN'
npm run sync:github
Remove-Item Env:GITHUB_TOKEN
```

For live local Next.js requests, add `GITHUB_TOKEN=...` to `.env.local` if using the optional calendar. For Vercel, use Project Settings > Environment Variables. Never use `NEXT_PUBLIC_GITHUB_TOKEN`, commit a token, or give it write permissions. A token is not needed for the basic site or public repository discovery. The API denies access to private READMEs.

## Content and files

- `data/site.ts` — existing profile, selected projects, skills, credentials and new resume URL. Review all claims before publishing.
- `data/workstation.ts` — desktops, evidence folder links, architecture descriptions.
- `data/portrait.ts` — ASCII text derived from the supplied photo.
- `lib/github.ts` — URL sanitation, README link extraction, exact aliases.
- `components/Github.tsx`, `app/api/github/` — live GitHub views and API routes.
- `components/Knowledge.tsx`, `Architecture.tsx`, `Vault.tsx`, `Boot.tsx` — v3 UI.
- `tests/github.test.mts` — pure logic tests; use Node 22+.

## Deploy

After local typecheck and production build pass, push the revised files and generated lockfile to GitHub. Import the repo in Vercel as Next.js, select a supported Node version and deploy. Do not use static export because GitHub API routes require the Next.js runtime. Review privacy and public Drive sharing before deployment. For an existing git working tree, copy into it carefully, inspect git diff, then commit/push.

## Verification and limitations

- Four unit tests pass for HTTPS-only links, labelled live/video extraction, empty READMEs and strict aliases.
- TypeScript transpilation reports zero syntax errors across 25 source/test files.
- Static component-derived Chromium layouts tested at 1440, 768, 390, 320 px: no document-level horizontal overflow, seven selected projects and four desktop links.
- npm registry and GitHub API DNS were unavailable. Full dependencies, semantic typecheck, Next.js build, hydration, live GitHub data and real Drive embeds could not be verified in this environment. Static previews use actual components/CSS but do not run React/Next or animate Canvas. Run the above commands and verify these interactions locally before deployment.

## Smoke test

Visit all 4 desktops, 7 project routes, graph, evidence, recruiter and 404. Test theme persistence, motion pause, startup skip, mobile navigation, terminal commands, Ctrl+K, Alt+0–4, graph select, architecture stages, GitHub README links, resume preview, and external folder access. Inspect browser console, run Lighthouse and verify actual project contributions and links before publication.
