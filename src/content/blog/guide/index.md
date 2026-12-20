---
title: UmmItTheme Guide
description: Setup, configuration and optional features of UmmItTheme.
date: 2026-12-20
tag: Guide
duration: 4 min
---

## Features

### Content collections

Six collections: `blog`, `infosec`, `ctf`, `musings`, `research` and `pages`.

### Generated OG images

Every page and post gets an Open Graph image rendered with Satori.

### Password-protected posts

Post bodies are encrypted at build time with AES-256-GCM and unlocked in the browser.

### View and like counters

Optional counters on the Firestore REST API, with no SDK. Off by default.

### Homepage sections

Badges, competitions, conferences, a skill radar, a GitHub graph and a tech stack.

### Pages

Friends, gear, links, projects, certs and video.

### Reading tools

RSS, sitemap, share dialog, table of contents and image carousel.

### Stale site notice

An optional popup that says the website has not been updated for many days. It appears once the site has not been rebuilt for a set number of days, and `config.yaml` turns it on or off. Off by default.

### Fonts

Self-hosted, so there are no external font requests.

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

### Config files

Edit `src/config/`: `site.ts` (name, nav, social links, email) and `profile.ts` (homepage bio and badges), then `friends`, `gear`, `links`, `projects`, `skills` (at least 3 entries for the radar), `competitions`, `conferences`, `certs`, `sponsor` and `stacks`.

```ts
// src/config/site.ts
export const siteConfig = {
  author: 'Your Name',
  github: 'your-username',
  title: 'My Site',
  email: 'you@example.com',
  // ...
}
```

```ts
// src/config/skills.ts: values are 0-100
export const skills: SkillItem[] = [
  { label: 'Linux', value: 80 },
  { label: 'Networking', value: 65 },
  { label: 'Web', value: 70 },
]
```

### Site URL and repo

Set `site` in `astro.config.ts`. Set `repo` (`owner/name`) in `src/config/site.ts` to show the Source link, the build stamp and the AI copy link. Set your timezone and hours in `src/components/TimeOverlap.astro`.

```ts
// astro.config.ts
export default defineConfig({
  site: 'https://your-site.example',
})
```

```ts
// src/config/site.ts
export const siteConfig = {
  repo: 'your-username/your-repo',
  // ...
}
```

```ts
// src/components/TimeOverlap.astro
const MY_TZ = 'Europe/London' // an IANA timezone
const MY_LABEL = 'London'
const MY_START = 9 // working hours, 24-hour clock
const MY_END = 17
```

### Avatar, favicons and OG bio

Replace `public/avatar.png`, the favicons and the `BIO` text in `src/utils/og-image.ts`.

### Posts

Replace the demo posts in `src/content/`. The pages `/posts-props` and `/md-style` document every frontmatter field and Markdown element.

```md
---
title: My First Post
description: One sentence shown in lists and link previews.
date: 2026-12-01
tag: Notes
duration: 3 min
---

## A heading

The post body in Markdown.
```

### Homepage sections

Turn sections on or off in `src/config/features.ts`. The GitHub contribution graph stays off until `github` in `src/config/site.ts` is your username.

```ts
// src/config/features.ts
export const features: FeaturesConfig = {
  sponsor: false,
  githubContributions: true,
  skills: true,
  // ...
}
```

### Icons

Every icon used in `src/config/` must be listed in the `safelist` of `uno.config.ts`, or it renders nothing.

```ts
// uno.config.ts
export default defineConfig({
  safelist: [
    'i-ri-rss-line',
    'i-simple-icons-mastodon', // the icon you just used in src/config/
  ],
})
```

## Optional features

### Counters

Set `enabled: true` and your Firebase project id in `src/config/views.ts`, then paste `docs/firestore.rules` into the Firebase console.

```ts
// src/config/views.ts
export const views: ViewsConfig = {
  enabled: true,
  projectId: 'your-firebase-project-id',
}
```

### Analytics

Fill in `src/config/analytics.ts` with your Umami script and website id.

```ts
// src/config/analytics.ts
export const analytics: AnalyticsConfig = {
  enabled: true,
  src: 'https://your-umami.example/script.js',
  websiteId: 'your-website-id',
}
```

### Password posts

Add `password: 'a-long-unique-passphrase'` to a `.md` post. The demo post `A Locked Post` uses `demo-password`. The source file still holds the plaintext, so keep the repo private if the content must stay private.

```md
---
title: A Locked Post
date: 2026-12-02
password: 'a-long-unique-passphrase'
---
```

### Stale site notice

Everything is in `config.yaml`: turn it on, set the number of days, and change the title, the message and the button text. A blank line in the message starts a new paragraph. Set `preview: true` to see the popup right away. The key keeps its old name, `deadManSwitch`, so existing configs still work.

```yaml
# config.yaml
deadManSwitch:
  enabled: true
  preview: false # true shows the popup now, ignoring the day threshold
  days: 50 # show the notice after this many days without a rebuild
  title: Site not updated
  message: |
    This website has not been updated for many days.

    Some of the content may be out of date.
  button: Got it
```

## Deployment

The site is static. Deploy `dist/` anywhere, or use `Dockerfile.vercel`.

```bash
bun run build   # then upload dist/ to any static host
```
