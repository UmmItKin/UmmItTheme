import type { ProfileConfig } from '@/types'

export const profile: ProfileConfig = {
  name: 'Your Name',
  taglineIcon: 'i-simple-icons-linux',
  intro: 'A short line about you and what you work on. HTML is allowed here, for example a <a class="prose-link" href="https://astro.build" target="_blank" rel="noopener noreferrer">link</a>.',
  subtagline: 'One sentence about your goal.',
  bio: [
    'First paragraph of your bio. Replace this text in src/config/profile.ts.',
    'Second paragraph. Each string in the bio array renders as one paragraph.',
  ],
  badges: {
    teams: [
      {
        href: 'https://example.com',
        title: 'Team Name',
        subtitle: 'CTF Team',
        description: 'A short description of the team.',
        icon: 'i-ri-team-line',
      },
    ],
    certifications: [
      {
        href: 'https://example.com',
        title: 'Cert Name',
        subtitle: 'Issuer',
        description: 'What the certification covers.',
        icon: 'i-ri-medal-line',
        color: '#6366f1',
      },
    ],
  },
}
