import type { ViewsConfig } from '@/types'

// Off by default. To turn on view and like counters, create a Firebase project,
// paste docs/firestore.rules into its console, then set enabled and your project id.
export const views: ViewsConfig = {
  enabled: false,
  projectId: 'your-firebase-project-id',
}
