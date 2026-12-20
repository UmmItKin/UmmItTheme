import type { FriendEntry } from '@/types'

// Put avatars in public/friends/ and point `image` at them.
export const friends: FriendEntry[] = [
  {
    name: 'Friend Name',
    image: '/avatar.png',
    url: 'https://example.com',
    github: 'https://github.com/example',
    tooltip: 'Optional hover text',
  },
]
