import type { ReactElement } from 'react'
import { Nav } from '@zendesk-ui/navigation'
import {
  BuildingIcon,
  HomeIcon,
  InboxIcon,
  LaptopPhoneIcon,
  PeopleIcon,
  ShapesIcon,
} from './icons'

interface NavEntry {
  id: string
  label: string
  icon: ReactElement
}

// The only product area that can be "current" on the Support rail in this
// prototype (the cloned page is the asset "Field order" screen).
const CURRENT_NAV_ID = 'asset-management'

const NAV_ITEMS: NavEntry[] = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'views', label: 'Views', icon: <InboxIcon /> },
  { id: 'customer-lists', label: 'Customer lists', icon: <PeopleIcon /> },
  { id: 'organizations', label: 'Organizations', icon: <BuildingIcon /> },
  { id: 'custom-objects', label: 'Custom objects', icon: <ShapesIcon /> },
  { id: 'asset-management', label: 'Asset management', icon: <LaptopPhoneIcon /> },
]

/**
 * Support's left navigation. Unlike Admin Center, Support has no second-level
 * navigation, so only the `Nav` icon rail is rendered (no `Subnav`, and hence
 * no collapse toggle). Icons are hover-only; the current product area is fixed.
 */
export const SupportSidebar = () => (
  <Nav>
    {NAV_ITEMS.map(({ id, label, icon }) => (
      <Nav.Item key={id} icon={icon} isCurrent={id === CURRENT_NAV_ID}>
        {label}
      </Nav.Item>
    ))}
  </Nav>
)
