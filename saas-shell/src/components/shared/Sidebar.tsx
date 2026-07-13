import type { ReactElement } from 'react'
import { Nav, Subnav } from '@zendesk-ui/navigation'
import {
  AppsIntegrationsIcon,
  BuildingIcon,
  FlowIcon,
  HomeIcon,
  KeyIcon,
  LaptopPhoneIcon,
  MonitorIcon,
  PaperPlaneIcon,
  PeopleIcon,
  RocketIcon,
  SparkleAltIcon,
} from './icons'

interface NavEntry {
  id: string
  label: string
  icon: ReactElement
}

// The only product that can be "current" in this prototype.
const CURRENT_NAV_ID = 'applications'

const NAV_ITEMS: NavEntry[] = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'organizations', label: 'Organizations', icon: <BuildingIcon /> },
  { id: 'people', label: 'People', icon: <PeopleIcon /> },
  { id: 'channels', label: 'Channels', icon: <PaperPlaneIcon /> },
  { id: 'ai', label: 'AI agents', icon: <SparkleAltIcon /> },
  { id: 'workspaces', label: 'Workspaces', icon: <MonitorIcon /> },
  { id: 'objects', label: 'Objects and rules', icon: <FlowIcon /> },
  { id: 'apps', label: 'Apps and integrations', icon: <AppsIntegrationsIcon /> },
  { id: 'it-assets', label: 'IT assets', icon: <LaptopPhoneIcon /> },
  { id: 'applications', label: 'Applications', icon: <KeyIcon /> },
  { id: 'launch', label: 'Getting started', icon: <RocketIcon /> },
]

const SUBNAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'managed-applications', label: 'Managed applications' },
] as const

interface SidebarProps {
  /** The currently selected subnav view. */
  currentSubnav: string
  /** Called when a subnav item is selected, to switch the main content view. */
  onSelectSubnav: (id: string) => void
}

/**
 * Left navigation: the product icon rail (`Nav`) plus the contextual
 * "Applications" panel (`Subnav`). The rail uses filled Zendesk nav glyphs; the
 * current product ("Applications") is highlighted via its selected background.
 *
 * The subnav is controlled by the app: selecting an item switches the main
 * content between the Overview and Managed applications pages.
 *
 * Marking the `Subnav` as `isCollapsible` makes `Nav` render the toggle button
 * at the bottom of the rail, which expands/collapses the second navigation
 * layer.
 */
export const Sidebar = ({ currentSubnav, onSelectSubnav }: SidebarProps) => (
  <>
    <Nav>
      {NAV_ITEMS.flatMap(({ id, label, icon }) => {
        const item = (
          <Nav.Item key={id} icon={icon} isCurrent={id === CURRENT_NAV_ID}>
            {label}
          </Nav.Item>
        )
        // Divider between the current product and the launchpad icon.
        return id === CURRENT_NAV_ID
          ? [item, <Nav.Separator key={`${id}-separator`} />]
          : [item]
      })}
    </Nav>
    <Subnav header="Applications" isCollapsible>
      {SUBNAV_ITEMS.map((item) => (
        <Subnav.Item
          key={item.id}
          isCurrent={item.id === currentSubnav}
          onAction={() => onSelectSubnav(item.id)}
        >
          {item.label}
        </Subnav.Item>
      ))}
    </Subnav>
  </>
)
