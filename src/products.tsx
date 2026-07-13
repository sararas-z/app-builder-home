import type { ReactElement } from 'react'
import { Icon } from './components/shared/Icon'

// Zendesk product glyphs for the header product tray. The `product-*` assets
// use `fill="currentColor"`, so the Icon wrapper themes them correctly.
import support from '@zendesk-ui/assets/icons/20px/product-support.svg?raw'
import knowledge from '@zendesk-ui/assets/icons/20px/product-knowledge.svg?raw'
import aiAgents from '@zendesk-ui/assets/icons/20px/product-ai-agents.svg?raw'
import chat from '@zendesk-ui/assets/icons/20px/product-chat.svg?raw'
import voice from '@zendesk-ui/assets/icons/20px/product-voice.svg?raw'
import analytics from '@zendesk-ui/assets/icons/20px/product-analytics.svg?raw'
import workforce from '@zendesk-ui/assets/icons/20px/product-workforce-management.svg?raw'
import quality from '@zendesk-ui/assets/icons/20px/product-quality-assurance.svg?raw'
import community from '@zendesk-ui/assets/icons/20px/product-community.svg?raw'
import sales from '@zendesk-ui/assets/icons/20px/product-sales.svg?raw'
import adminCenter from '@zendesk-ui/assets/icons/20px/product-admin-center.svg?raw'

export interface ProductEntry {
  value: string
  label: string
  href: string
  icon: ReactElement
  isSelected?: boolean
}

/**
 * Products shown in the header product tray. The order and labels mirror the
 * Zendesk global navigation reference. The current product (`isSelected`) is
 * computed by the app from the active page and drives both the tray button
 * label and the highlighted tray row. Support and Admin center carry hash
 * routes so the app can recognise and act on their clicks.
 */
export const PRODUCTS: ProductEntry[] = [
  { value: 'support', label: 'Support', href: '#product-support', icon: <Icon svg={support} /> },
  { value: 'knowledge', label: 'Knowledge', href: '#', icon: <Icon svg={knowledge} /> },
  { value: 'ai-agents', label: 'AI agents', href: '#', icon: <Icon svg={aiAgents} /> },
  { value: 'chat', label: 'Chat', href: '#', icon: <Icon svg={chat} /> },
  { value: 'voice', label: 'Voice', href: '#', icon: <Icon svg={voice} /> },
  { value: 'analytics', label: 'Analytics', href: '#', icon: <Icon svg={analytics} /> },
  {
    value: 'workforce-management',
    label: 'Workforce management',
    href: '#',
    icon: <Icon svg={workforce} />,
  },
  {
    value: 'quality-assurance',
    label: 'Quality assurance',
    href: '#',
    icon: <Icon svg={quality} />,
  },
  { value: 'community', label: 'Community', href: '#', icon: <Icon svg={community} /> },
  { value: 'sales', label: 'Sales', href: '#', icon: <Icon svg={sales} /> },
  {
    value: 'admin-center',
    label: 'Admin center',
    href: '#product-admin-center',
    icon: <Icon svg={adminCenter} />,
  },
]
