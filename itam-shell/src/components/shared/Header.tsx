import type { MouseEvent, ReactNode } from 'react'
import { Header } from '@zendesk-ui/navigation'
import { Avatar } from '@zendeskgarden/react-avatars'
import { Tooltip } from '@zendeskgarden/react-tooltips'

/** Person glyph used for the avatar's icon state (direct SVG child of Avatar). */
const PersonGlyph = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" focusable="false">
    <path
      fill="currentColor"
      d="M10.001 10c3.193 0 5.638 1.914 6.63 4.597a2.05 2.05 0 0 1-.361 2.06 2.42 2.42 0 0 1-1.85.843H5.583c-.73 0-1.41-.319-1.849-.843a2.05 2.05 0 0 1-.36-2.06C4.363 11.914 6.807 10 10 10m0-8.333a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5"
    />
  </svg>
)
import {
  AiCopilotIcon,
  BellIcon,
  PlusIcon,
  RescueRingIcon,
  RocketIcon,
  SearchIcon,
} from './icons'
import { ServeButton } from './ServeButton'
/** Prevents the click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/** A hover-only header action button (clicks are swallowed). */
const Action = ({
  label,
  tooltip,
  children,
}: {
  label: string
  tooltip?: ReactNode
  children: ReactNode
}) => (
  <Header.IconButton
    tooltip={tooltip ?? label}
    aria-label={label}
    onMouseDown={blockInteraction}
    onClick={blockInteraction}
  >
    {children}
  </Header.IconButton>
)

/** Small keycap chip used inside tooltips to hint a keyboard shortcut. */
const Keycap = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      borderRadius: 4,
      background: 'rgba(255, 255, 255, 0.16)',
      fontSize: 11,
      fontWeight: 500,
      lineHeight: 1,
    }}
  >
    {children}
  </span>
)

/**
 * Hover-only "Add" button shown at the start of the Support header (in place of
 * the account name). Clicks are swallowed; only the hover state is active.
 */
const AddButton = () => (
  <Tooltip
    content="Add"
    size="small"
    appendToNode={typeof document !== 'undefined' ? document.body : undefined}
    zIndex={9999}
  >
    <button
      type="button"
      className="zd-add-button"
      aria-label="Add"
      onMouseDown={blockInteraction}
      onClick={blockInteraction}
    >
      <PlusIcon style={{ width: 16, height: 16, color: 'var(--fg-subtle, #646864)' }} />
      Add
    </button>
  </Tooltip>
)

/** Tooltip content for the search action: label plus a ⌘K shortcut hint. */
const searchTooltip = (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    Search
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      <Keycap>⌘</Keycap>
      <Keycap>K</Keycap>
    </span>
  </span>
)

interface AppHeaderProps {
  /** Drives the product-specific set of header actions and the avatar status. */
  product: 'admin-center' | 'support'
}

/**
 * Top application bar: Zendesk brandmark and the product tray (both rendered by
 * `Header` from the `products` passed to `Product`), the current account name,
 * global search, a product-specific set of actions, and the profile avatar.
 *
 * Admin Center shows the Admin copilot + Help actions; Support shows
 * notifications, Launchpad, and Help (separated by dividers) and an avatar that
 * reflects the agent's offline status. Every action is hover-only — clicks are
 * swallowed — and the avatar is a static image with no hover/click affordance.
 */
export const AppHeader = ({ product }: AppHeaderProps) => {
  const isSupport = product === 'support'

  return (
    <Header
      startChildren={
        <>
          <Header.Separator />
          {isSupport ? (
            <AddButton />
          ) : (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: 14,
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              Acme
            </span>
          )}
        </>
      }
    >
      {isSupport ? (
        <>
          <Action label="Search" tooltip={searchTooltip}>
            <SearchIcon />
          </Action>
          <ServeButton />
          <Header.Separator />
          <Action label="Notifications">
            <BellIcon />
          </Action>
          <Header.Separator />
          <Action label="Launchpad">
            <RocketIcon />
          </Action>
          <Action label="Help">
            <RescueRingIcon />
          </Action>
          <Avatar size="extrasmall" status="offline" backgroundColor="#68737d">
            <PersonGlyph />
          </Avatar>
        </>
      ) : (
        <>
          <Header.Search placeholder="Search admin center" buttonWidth="320px" />
          <Action label="Admin copilot">
            <AiCopilotIcon />
          </Action>
          <Action label="Help">
            <RescueRingIcon />
          </Action>
          <Avatar size="extrasmall" backgroundColor="#68737d">
            <PersonGlyph />
          </Avatar>
        </>
      )}
    </Header>
  )
}
