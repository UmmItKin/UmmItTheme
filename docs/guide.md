# UmmItTheme guide

Setup, configuration and optional features. Back to the [README](../README.md).

## Features

- **6 content collections**: `blog`, `infosec`, `ctf`, `musings`, `research`, `pages`
- **Generated OG images** per page and per post, rendered with Satori
- **Password-protected posts**: bodies encrypted at build time (AES-256-GCM), unlocked in the browser
- **Optional view and like counters** on the Firestore REST API, no SDK (off by default)
- **Homepage sections** for badges, competitions, conferences, a skill radar, a GitHub graph and a tech stack
- **Pages** for friends, gear, links, projects, certs and video
- **RSS, sitemap, share dialog, table of contents, image carousel**
- **Optional Dead Man's Switch** notice, toggled in `config.yaml` (off by default)
- **Self-hosted fonts**, no external font requests

## Use this template

This repository is a GitHub template. Click **Use this template** at the top of the repository page to create your own copy with a clean history.

## Getting started

You need [Bun](https://bun.sh/) and Node 24.x.

```bash
bun install
bun dev          # http://localhost:4321
bun run build    # output in dist/
bun lint:fix
```

Use `bun run build`, not `bun build`, which runs Bun's own bundler.

`bun install` also installs a pre-commit hook that runs lint-staged, `bun run lint` and `bun run build`, so a commit fails if the build is broken.

## Make it yours

1. Edit `src/config/`: `site.ts` (name, nav, social links, email), `profile.ts` (homepage bio and badges), then `friends`, `gear`, `links`, `projects`, `skills` (at least 3 entries for the radar), `competitions`, `conferences`, `certs`, `sponsor` and `stacks`.
2. Set `site` in `astro.config.ts`, and `repo` (`owner/name`) in `src/config/site.ts` to show the Source link, the build stamp and the AI copy link. Set your timezone and hours in `src/components/TimeOverlap.astro`.
3. Replace `public/avatar.png`, the favicons and the `BIO` text in `src/utils/og-image.ts`.
4. Replace the demo posts in `src/content/`. The pages `/posts-props` and `/md-style` document every frontmatter field and Markdown element.
5. Turn homepage sections on or off in `src/config/features.ts`. The GitHub contribution graph is off until `github` in `src/config/site.ts` is your username.
6. Every icon used in `src/config/` must be listed in the `safelist` of `uno.config.ts`, or it renders nothing.

## Optional features

- **Counters**: set `enabled: true` and your Firebase project id in `src/config/views.ts`, then paste `docs/firestore.rules` into the Firebase console.
- **Analytics**: fill in `src/config/analytics.ts` with your Umami script and website id.
- **Password posts**: add `password: 'a-long-unique-passphrase'` to a `.md` post. The demo post `A Locked Post` uses `demo-password`. The source file still holds the plaintext, so keep the repo private if the content must stay private.
- **Dead Man's Switch**: set `deadManSwitch.enabled` in `config.yaml` and edit `src/components/dead-man-message.md`.

## Deployment

The site is static. Deploy `dist/` anywhere, or use `Dockerfile.vercel`.
