# Folio

> Build a portfolio in under 5 minutes. No code. No login. No nonsense.

Folio is a Next.js wizard that asks you a few questions, lets you pick a vibe, and spits out a fully rendered portfolio at a shareable URL — all stored in your browser, no server required.

---

## What it does

You walk through 5 steps:

1. **About** — name, title, tagline, bio, location
2. **Style** — pick a theme (see below)
3. **Work** — add skills and project highlights
4. **Connect** — drop in your socials (all optional — no judgment if you're not on TikTok)
5. **Resume** — upload a `.pdf`, `.doc`, or `.txt` and skills/experience auto-fill from it

Hit **Build my portfolio** and you land on `/portfolio/<uuid>` — a fully themed, shareable page. Everything lives in `localStorage`. No accounts, no backend, no data leaves your browser.

---

## Themes

| Emoji | Name | Vibe |
|-------|------|------|
| ⚡ | Gen-Z Pop | Hot pinks, electric gradients, chunky fonts |
| ◻️ | Minimalist | Clean whites, single accent, breathing room |
| 🌑 | Dark Aesthetic | Deep blacks, neon glows, cyber vibes |
| 💿 | Retro Y2K | Pastels, chrome, pixel nostalgia |
| 💼 | Professional | Navy, stone, trusted typography |
| 🎨 | Creative Chaos | Asymmetric layouts, expressive, art-forward |

Each theme is a standalone React component that receives `PortfolioData` and renders its own layout. If you have YouTube or Instagram connected, every theme also renders a **Content** section with placeholder "Most viewed" / "Top posts" cards linking to your channel.

---

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Framer Motion** — `AnimatePresence` for wizard step transitions
- **Lucide React** — icons
- **react-dropzone** — resume upload
- **e2e** — agentic end-to-end tests (see below)

No database. No auth. `localStorage` only.

---

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The wizard is at `/create`. Generated portfolios live at `/portfolio/<uuid>`.

---

## e2e tests

Tests use the [e2e](https://e2e.com) framework with `claudeCode()` as the agent executor — no separate API key needed, it uses your Claude Code subscription.

```bash
npx e2e run tests/buildportfolio.e2e.ts
```

The test drives the full wizard as "Jordan Lee": picks Dark Aesthetic, connects LinkedIn/GitHub/YouTube (leaves Instagram and TikTok blank — the user keeps those private), uploads a plain-text resume, builds the portfolio, and asserts the result. Agent steps are cached after the first run, so subsequent runs complete in ~25 s at ~86% cache hit rate (~$0.11/run).

```
Tests  1 passed
   AI  69.4k tokens · 86% cached · $0.11 · 2 model calls
Cache  5 replayed · 1 handed off
 Time  29.67s
```

---

## Findings from e2e verification

These are real observations from running the tests — things that only surfaced by driving the app end-to-end rather than reading the code.

### Socials are URL fields, not OAuth

There's no "Connect with LinkedIn" button. The wizard has plain text inputs. You type a URL, it gets stored as-is, and `ensureHttp()` prepends `https://` before rendering. Confirmed live: entering `youtube.com/@jordanlee` produces `href="https://youtube.com/@jordanlee"` in the DOM. Fast and private — but also unverified.

### Resume skills silently drop if you've already added any manually

`parseResumeText()` extracts skills from the uploaded file, but the result is only applied when `data.skills.length === 0`. Add even one skill in the Work step and the resume parse runs but its output is thrown away with no warning. The test works around this by telling the agent to skip the manual skills field entirely.

### ContentPreview turned one YouTube link into five

After the Content section was added (placeholder "Most viewed" cards for YouTube, "Top posts" for Instagram), the locator `a[href*="youtube.com/@jordanlee"]` suddenly matched 5 elements: 1 SocialBar pill + 1 "View channel →" header + 3 thumbnail anchors — all pointing to the same URL. The fix: `.filter({ hasText: 'YouTube' })` selects only the SocialBar pill, the one anchor whose visible text actually says "YouTube".

### Short random IDs confused the agent's end-state detection

The original `generateId()` used `Math.random().toString(36).slice(2, 10)` and produced IDs like `j0mk7q8v`. After clicking "Build my portfolio" and landing on `/portfolio/j0mk7q8v`, the agent replayed the button click from cache but couldn't reconcile the new URL with the recorded end state — the short slug didn't read as an identifier. It waited the full 15 s timeout before falling through to a live model call. Switching to `crypto.randomUUID()` fixed it. Standard UUIDs are unambiguous, and the agent now hands off cleanly after the button tap.

### Next.js flagged two prerender warnings

- **`/create`**: `Math.random()` in a Client Component is evaluated at prerender time, not per-visit. Source: the old `generateId()`. Resolved by the UUID switch above.
- **`/portfolio/[id]`**: `useParams()` outside `<Suspense>` blocks streaming prerender. The page works fine at runtime — this is a Next.js App Router hint about streaming, not a user-facing bug.

### Replay cache makes the test cheap to run repeatedly

The framework records each `agent.act` step the first time it succeeds. On subsequent runs the five wizard steps (welcome, about, style, work, socials) all replay from cache at ~0 cost. Only the "Build my portfolio" step hands off to the agent on each run because it navigates to a fresh UUID every time. This is the happy path for agentic testing: pay once to record, nearly free to replay.
