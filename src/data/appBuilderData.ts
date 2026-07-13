export interface AppBuilderApp {
  id: string
  name: string
  updated: string
  status: 'Draft' | 'Published'
}

export const appBuilderApps: AppBuilderApp[] = [
  {
    id: '1',
    name: 'Assignee History Tracker',
    updated: 'Jul 9, 2026, 11:21 PM',
    status: 'Draft',
  },
  {
    id: '2',
    name: 'Guided Breathing for Agents',
    updated: 'Jul 9, 2026, 10:25 PM',
    status: 'Published',
  },
  {
    id: '3',
    name: 'Attachment Manager',
    updated: 'Jun 9, 2026, 5:46 PM',
    status: 'Draft',
  },
  {
    id: '4',
    name: 'Untitled app',
    updated: 'Apr 6, 2026, 6:40 AM',
    status: 'Draft',
  },
  {
    id: '5',
    name: 'Untitled app',
    updated: 'Mar 30, 2026, 1:48 PM',
    status: 'Draft',
  },
  {
    id: '6',
    name: 'Untitled app',
    updated: 'Oct 8, 2025, 7:29 AM',
    status: 'Draft',
  },
]
