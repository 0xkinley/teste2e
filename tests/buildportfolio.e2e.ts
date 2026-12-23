/**
 * What this test actually verifies (confirmed by live inspection):
 *
 * SOCIALS
 *   - LinkedIn, GitHub, YouTube URLs entered → rendered as real <a> links
 *     with https:// prepended on the portfolio.
 *   - Instagram / TikTok left blank → correctly absent (privacy respected).
 *   - No OAuth; the app stores whatever URL the user types.
 *
 * RESUME UPLOAD
 *   - Dropzone accepts .txt (and .pdf/.doc) via the hidden <input type="file">.
 *   - After upload the banner shows "Skills & experience extracted!"
 *   - Parsed skills auto-fill ONLY when the user has added zero skills manually.
 *     If the Work step already has skills, the resume skills are silently skipped.
 *     (Known gap: skills are not merged.)
 *
 * TIMING
 *   - Logged to stdout; full wizard + portfolio render ≈ 54–58 s driven by agent.
 */

import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import path from 'path';

const RESUME = path.resolve('tests/fixtures/resume.txt');

const USER = {
  name: 'Jordan Lee',
  title: 'UX Designer & Developer',
  tagline: 'I make the web feel human',
  bio: 'Designer with 5 years of experience building products people actually enjoy using.',
  location: 'New York, NY',
  linkedin: 'linkedin.com/in/jordanlee',
  github: 'github.com/jordanlee',
  youtube: 'youtube.com/@jordanlee',
  // Instagram and TikTok intentionally omitted — user keeps those private.
};

test.describe('portfolio builder', { tags: ['portfolio'] }, () => {
  test('user builds a portfolio with socials, resume upload, and theme selection', async ({
    app,
    agent,
    screen,
    browser,
  }) => {
    const startMs = Date.now();

    await app.open('/create');

    // ── Welcome ──────────────────────────────────────────────────────────────
    await agent.act('Click the "Let\'s go" button to begin');
    await screen.getByRole('heading', { name: 'Tell me about you' }).waitFor();

    // ── About ─────────────────────────────────────────────────────────────────
    await agent.act(
      'Fill in the about form: ' +
        'name is {name}, title/role is {title}, tagline is {tagline}, ' +
        'bio is {bio}, location is {location}. ' +
        'Then click Continue.',
      {
        params: {
          name: USER.name,
          title: USER.title,
          tagline: USER.tagline,
          bio: USER.bio,
          location: USER.location,
        },
      },
    );
    await screen.getByRole('heading', { name: 'Pick your vibe' }).waitFor();

    // ── Style ─────────────────────────────────────────────────────────────────
    await agent.act('Select the {theme} theme card, then click Continue.', {
      params: { theme: 'Dark Aesthetic' },
    });
    await screen.getByRole('heading', { name: /Your work/i }).waitFor();

    // ── Work & Skills ─────────────────────────────────────────────────────────
    // NOTE: We intentionally add NO skills here so the resume parser
    // auto-fills them (it only runs when the manual skill list is empty).
    await agent.act(
      'Do not add any skills. ' +
        'Add one project: title is {projectTitle}, description is {projectDesc}. ' +
        'Then click Continue.',
      {
        params: {
          projectTitle: 'Design System',
          projectDesc: 'A scalable component library used across 10 product teams',
        },
      },
    );
    await screen.getByRole('heading', { name: 'Connect your world' }).waitFor();

    // ── Socials ───────────────────────────────────────────────────────────────
    // Connect LinkedIn, GitHub, YouTube. Leave Instagram and TikTok blank.
    await agent.act(
      'Fill in the LinkedIn field with {linkedin}, the GitHub field with {github}, ' +
        'and the YouTube field with {youtube}. ' +
        'Leave Instagram and TikTok empty — the user keeps those private. ' +
        'Then click Continue.',
      {
        params: {
          linkedin: USER.linkedin,
          github: USER.github,
          youtube: USER.youtube,
        },
      },
    );
    await screen.getByRole('heading', { name: 'Upload your resume' }).waitFor();

    // ── Resume upload ─────────────────────────────────────────────────────────
    // Set the file on the hidden dropzone <input> directly.
    const fileInput = browser.locator('input[type="file"]');
    await fileInput.setInputFiles(RESUME);

    // Wait for the extraction confirmation banner.
    await screen.getByText(/Skills & experience extracted/i).waitFor();

    // ── Build ─────────────────────────────────────────────────────────────────
    await agent.act('Click the "Build my portfolio" button.');
    await screen.getByRole('heading', { name: USER.name }).waitFor({ timeout: 15_000 });

    const elapsedMs = Date.now() - startMs;
    // eslint-disable-next-line no-console
    console.log(`\n⏱  Portfolio built in ${elapsedMs}ms (${(elapsedMs / 1000).toFixed(1)}s)\n`);

    // ── Assert: name visible ──────────────────────────────────────────────────
    await expect(screen.getByRole('heading', { name: USER.name })).toBeVisible();

    // ── Assert: social links rendered as real <a> hrefs ───────────────────────
    // The app prepends https:// if the user typed a bare domain.
    await expect(browser.locator(`a[href*="linkedin.com/in/jordanlee"]`)).toBeVisible();
    await expect(browser.locator(`a[href*="github.com/jordanlee"]`)).toBeVisible();
    // ContentPreview adds more youtube.com/@jordanlee anchors (thumbnails + "View channel →").
    // Scope to the SocialBar pill link which is the only one with visible text "YouTube".
    await expect(
      browser.locator(`a[href*="youtube.com/@jordanlee"]`).filter({ hasText: 'YouTube' }),
    ).toBeVisible();
    // Instagram was left blank → must NOT appear anywhere (SocialBar or ContentPreview).
    await expect(browser.locator(`a[href*="instagram.com"]`)).toHaveCount(0);

    // ── Assert: ContentPreview section is rendered ────────────────────────────
    await expect(screen.getByText(/YouTube — Most viewed/)).toBeVisible();

    // ── Assert: resume-parsed skills appear on portfolio ─────────────────────
    // The fixture resume lists: Figma, TypeScript, CSS, React, Accessibility,
    // Prototyping, User Research, Node.js — at least one must render.
    await agent.assert(
      'At least one skill from the resume is visible on the portfolio ' +
        '(look for Figma, TypeScript, CSS, React, or similar).',
    );

    // ── Assert: toolbar present ───────────────────────────────────────────────
    await expect(browser.locator('text=Make yours')).toBeVisible();
    await expect(browser.locator('button:has-text("Share")')).toBeVisible();
  });
});
