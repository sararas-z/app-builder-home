import type { MouseEvent, ReactNode } from 'react'
import { Header } from '@zendesk-ui/navigation'
import { Avatar } from '@zendeskgarden/react-avatars'

/** Person glyph used for the avatar's icon state (direct SVG child of Avatar). */
const PersonGlyph = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" focusable="false">
    <path
      fill="currentColor"
      d="M10.001 10c3.193 0 5.638 1.914 6.63 4.597a2.05 2.05 0 0 1-.361 2.06 2.42 2.42 0 0 1-1.85.843H5.583c-.73 0-1.41-.319-1.849-.843a2.05 2.05 0 0 1-.36-2.06C4.363 11.914 6.807 10 10 10m0-8.333a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5"
    />
  </svg>
)
import { AiCopilotIcon, RescueRingIcon } from './icons'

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

/**
 * Top application bar: Zendesk brandmark and the product tray (both rendered by
 * `Header` from the `products` passed to `Product`), the current account name,
 * global search, the Admin copilot + Help actions, and the profile avatar.
 *
 * Every action is hover-only — clicks are swallowed — and the avatar is a
 * static image with no hover/click affordance.
 */
export const AppHeader = () => (
  <Header
    startChildren={
      <>
        <Header.Separator />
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
      </>
    }
  >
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
  </Header>
)
