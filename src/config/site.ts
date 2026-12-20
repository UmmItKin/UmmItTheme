import type { NavLink, SocialLink } from '@/types'

export const siteConfig = {
  author: 'Your Name',
  github: 'example',
  // owner/name of the GitHub repo. Leave empty to hide the Source link, the build stamp and the AI copy link.
  repo: '',
  title: 'UmmItTheme',
  subtitle: 'A minimal portfolio and blog theme for Astro',
  description: 'A portfolio and blog theme built on Astro, Vue and UnoCSS.',
  image: {
    src: '/avatar.png',
    alt: 'Website Main Image',
  },
  email: 'you@example.com',
  email_two: 'you@example.com',
  avatar: '/avatar.png',
  siteStartedAt: '2026-01-01T00:00:00+0000',
  preconnect: [] as string[],
  // Placeholder links go to each site's root. Replace them with your profile URLs.
  socialLinks: [
    {
      text: 'GitHub',
      href: 'https://github.com',
      icon: 'i-simple-icons-github',
      header: 'i-ri-github-line',
    },
    {
      text: 'Twitter',
      href: 'https://twitter.com',
      icon: 'i-simple-icons-x',
      header: 'i-ri-twitter-x-line',
    },
    {
      text: 'Youtube',
      href: 'https://www.youtube.com',
      icon: 'i-simple-icons-youtube',
    },
  ] as SocialLink[],
  header: {
    logo: {
      src: '/avatar.png',
      alt: 'Logo Image',
    },
    navLinks: [
      { text: 'Blog', href: '/blog' },
      { text: 'Projects', href: '/projects' },
      { text: 'Friends', href: '/friends' },
      { text: 'Gear', href: '/gear' },
      { text: 'Certs', href: '/certs' },
      { text: 'Links', href: '/links' },
    ] as NavLink[],
  },
  page: {
    blogLinks: [
      { text: 'Blog', href: '/blog' },
      { text: 'InfoSec', href: '/infosec' },
      { text: 'CTF', href: '/ctf' },
      { text: 'Research', href: '/research' },
      { text: 'Musings', href: '/musings' },
      { text: 'Video', href: '/video' },
    ] as NavLink[],
  },
  footer: {
    navLinks: [
      { text: 'Posts Props', href: '/posts-props' },
      { text: 'Markdown Style', href: '/md-style' },
    ] as NavLink[],
  },
}

export default siteConfig
