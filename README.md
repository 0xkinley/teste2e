# Folio — Portfolio Builder

A Next.js app that walks users through a 5-step wizard (name, style, skills, socials, resume) and generates a themed portfolio saved to `localStorage`, rendered at `/portfolio/[id]`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to run the wizard.

## Running the e2e test

```bash
npx e2e run tests/buildportfolio.e2e.ts
```

The test drives the full wizard as "Jordan Lee": picks the Dark Aesthetic theme, connects LinkedIn/GitHub/YouTube (leaves Instagram and TikTok blank), uploads a `.txt` resume, builds the portfolio, and asserts the result. Agent steps are cached after the first run, so subsequent runs complete in ~25 s.

---

## Findings from e2e verification

These are observations made while writing and running `tests/buildportfolio.e2e.ts` against the live app — things that wouldn't have surfaced from a code review alone.

### Socials are plain URL fields, not OAuth

The wizard's Connect step stores whatever text the user types. `SocialBar` and `ContentPreview` both call `ensureHttp()` to prepend `https://` before rendering `<a href>`. Confirmed by inspection: entering `linkedin.com/in/jordanlee` produces `href="https://linkedin.com/in/jordanlee"` in the DOM. No token, no redirect, no verification — just a link.

### Resume skill auto-fill silently drops if any manual skills exist

`parseResumeText()` extracts skills from the uploaded file, but the result is only applied when `data.skills.length === 0`. If the user adds even one skill manually in the Work step, the resume parse runs but its output is discarded. The UI gives no indication. The test works around this by instructing the agent not to add any manual skills.

### ContentPreview adds multiple anchors to the same URL

After the ContentPreview section was added (YouTube "Most viewed" / Instagram "Top posts" placeholder cards), the assertion `browser.locator('a[href*="youtube.com/@jordanlee"]')` matched 5 elements: 1 SocialBar pill link + 1 "View channel →" header link + 3 thumbnail `<a>` tags — all pointing to the same URL. The fix was `.filter({ hasText: 'YouTube' })`, which uniquely selects the SocialBar link because it is the only anchor whose visible text contains "YouTube".

### Short random IDs confused the e2e agent step

`generateId()` originally used `Math.random().toString(36).slice(2, 10)`, producing IDs like `j0mk7q8v`. When the "Build my portfolio" step navigated to `/portfolio/j0mk7q8v`, the agent replayed the button click from cache but then couldn't match the expected end state — it didn't recognise the short slug as an identifier, waited the full 15 s timeout, and fell through to a live model call. Switching to `crypto.randomUUID()` (standard UUIDs like `110e8400-e29b-41d4-a716-446655440000`) resolved this; the agent now hands off cleanly after the button tap.

### Next.js prerender warnings in the console

Two console errors appeared during the test run:

- **`/create`**: `Math.random()` called inside a Client Component is flagged as an unstable value during prerender. Source: the old `generateId()` call. Resolved by the UUID change above.
- **`/portfolio/[id]`**: `useParams()` called outside `<Suspense>` blocks prerendering. The portfolio still renders correctly at runtime; this is a streaming/prerender hint from Next.js App Router, not a functional bug.

### Replay cache keeps CI fast

The e2e framework records each `agent.act` step the first time it succeeds. On subsequent runs all five wizard steps replay from cache with no model call; only the final "Build my portfolio" step (which navigates to a new random URL each run) hands off to the agent. Total run time: ~25 s, ~86% tokens cached, ~$0.11 per run.
