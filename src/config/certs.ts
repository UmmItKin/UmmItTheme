import type { CertEntry } from '@/types'

export const credlyProfile = 'https://www.credly.com/'

export const certs: CertEntry[] = [
  {
    title: 'Example Certification',
    issuer: 'Issuer Name',
    description: 'A short description of the exam and what it proves.',
    links: [
      {
        text: 'Certificate',
        href: 'https://example.com',
        icon: 'i-ri-file-pdf-2-line',
      },
    ],
  },
]
