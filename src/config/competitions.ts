import type { CompetitionEntry } from '@/types'

export const competitions: CompetitionEntry[] = [
  {
    name: 'Example CTF 2026',
    href: 'https://ctftime.org/',
    date: 'Jan 1-2, 2026',
    team: 'Team Name',
    division: 'General',
    placement: '10/500',
    details: '1,000 / 20',
    subDetails: 'Overall: 12/800',
  },
]

export interface ContributionEntry {
  href: string
  event: string
  date: string
  role: string
}

export const contributions: ContributionEntry[] = [
  {
    href: 'https://ctftime.org/',
    event: 'Example CTF 2026',
    date: 'Jan 1-2, 2026',
    role: 'Challenge Author',
  },
]
