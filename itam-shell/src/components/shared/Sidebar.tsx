import { useState } from 'react'
import type { ReactElement } from 'react'
import { Nav, Subnav } from '@zendesk-ui/navigation'
import {
  AppsIntegrationsIcon,
  BuildingIcon,
  FlowIcon,
  HomeIcon,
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
const CURRENT_NAV_ID = 'it-assets'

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
  { id: 'launch', label: 'Getting started', icon: <RocketIcon /> },
]

const SUBNAV_ITEMS = [
  { id: 'it-asset-management', label: 'IT asset management' },
  { id: 'fields', label: 'Fields' },
  { id: 'types', label: 'Types' },
  { id: 'statuses', label: 'Statuses' },
  { id: 'locations', label: 'Locations' },
] as const

/**
 * Left navigation: the product icon rail (`Nav`) plus the contextual
 * "IT assets" panel (`Subnav`). The rail uses filled Zendesk nav glyphs; the
 * current product ("IT assets") is highlighted via its selected background.
 *
 * Marking the `Subnav` as `isCollapsible` makes `Nav` render the toggle button
 * at the bottom of the rail, which expands/collapses the second navigation
 * layer.
 */
export const Sidebar = () => {
  const [currentSubnav, setCurrentSubnav] = useState<string>('fields')

  return (
    <>
      <Nav>
        {NAV_ITEMS.flatMap(({ id, label, icon }) => {
          const item = (
            <Nav.Item key={id} icon={icon} isCurrent={id === CURRENT_NAV_ID}>
              {label}
            </Nav.Item>
          )
          // Divider between IT asset management and the launchpad icon.
          return id === CURRENT_NAV_ID
            ? [item, <Nav.Separator key={`${id}-separator`} />]
            : [item]
        })}
      </Nav>
      <Subnav header="IT assets" isCollapsible>
        <Subnav.ItemGroup legend="Assets">
          {SUBNAV_ITEMS.map((item) => (
            <Subnav.Item
              key={item.id}
              isCurrent={item.id === currentSubnav}
              onAction={() => setCurrentSubnav(item.id)}
            >
              {item.label}
            </Subnav.Item>
          ))}
        </Subnav.ItemGroup>
      </Subnav>
    </>
  )
}
