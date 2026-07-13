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
const CURRENT_NAV_ID = 'apps'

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
  { id: 'apps', label: 'Apps' },
  { id: 'zendesk-support-apps', label: 'Zendesk Support apps' },
  { id: 'channel-apps', label: 'Channel apps' },
  { id: 'app-builder', label: 'App builder' },
] as const

const INTEGRATIONS_ITEMS = [
  { id: 'integrations', label: 'Integrations' },
  { id: 'conversations-integrations', label: 'Conversations integrations' },
  { id: 'logs', label: 'Logs' },
] as const

const ACTIONS_ITEMS = [
  { id: 'custom-actions', label: 'Custom actions' },
  { id: 'action-flows', label: 'Action flows' },
  { id: 'mcp-connections', label: 'MCP connections' },
] as const

const API_ITEMS = [
  { id: 'conversations-api', label: 'Conversations API' },
  { id: 'api-configuration', label: 'API configuration' },
  { id: 'api-tokens', label: 'API tokens' },
  { id: 'oauth-clients', label: 'OAuth clients' },
  { id: 'external-oauth-clients', label: 'External OAuth clients' },
  { id: 'api-analytics', label: 'API analytics' },
] as const

const CONNECTIONS_ITEMS = [
  { id: 'connections', label: 'Connections' },
  { id: 'oauth-clients-connections', label: 'OAuth Clients' },
] as const

/**
 * Left navigation: the product icon rail (`Nav`) plus the contextual
 * "Apps and integrations" panel (`Subnav`). The rail uses filled Zendesk nav glyphs; the
 * current product ("Apps and integrations") is highlighted via its selected background.
 *
 * Marking the `Subnav` as `isCollapsible` makes `Nav` render the toggle button
 * at the bottom of the rail, which expands/collapses the second navigation
 * layer.
 */
export const Sidebar = () => {
  const [currentSubnav, setCurrentSubnav] = useState<string>('app-builder')

  return (
    <>
      <Nav>
        {NAV_ITEMS.flatMap(({ id, label, icon }) => {
          const item = (
            <Nav.Item key={id} icon={icon} isCurrent={id === CURRENT_NAV_ID}>
              {label}
            </Nav.Item>
          )
          // Divider between Apps and integrations and the launchpad icon.
          return id === CURRENT_NAV_ID
            ? [item, <Nav.Separator key={`${id}-separator`} />]
            : [item]
        })}
      </Nav>
      <Subnav header="Apps and integrations" isCollapsible>
        <Subnav.ItemGroup legend="Apps">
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
        <Subnav.ItemGroup legend="Integrations">
          {INTEGRATIONS_ITEMS.map((item) => (
            <Subnav.Item
              key={item.id}
              isCurrent={item.id === currentSubnav}
              onAction={() => setCurrentSubnav(item.id)}
            >
              {item.label}
            </Subnav.Item>
          ))}
        </Subnav.ItemGroup>
        <Subnav.ItemGroup legend="Actions">
          {ACTIONS_ITEMS.map((item) => (
            <Subnav.Item
              key={item.id}
              isCurrent={item.id === currentSubnav}
              onAction={() => setCurrentSubnav(item.id)}
            >
              {item.label}
            </Subnav.Item>
          ))}
        </Subnav.ItemGroup>
        <Subnav.ItemGroup legend="APIs">
          {API_ITEMS.map((item) => (
            <Subnav.Item
              key={item.id}
              isCurrent={item.id === currentSubnav}
              onAction={() => setCurrentSubnav(item.id)}
            >
              {item.label}
            </Subnav.Item>
          ))}
        </Subnav.ItemGroup>
        <Subnav.ItemGroup legend="Connections">
          {CONNECTIONS_ITEMS.map((item) => (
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
