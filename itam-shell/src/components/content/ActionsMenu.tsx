import type { SVGProps } from 'react'
import { ThemeProvider } from '@zendeskgarden/react-theming'
import { Anchor, Button } from '@zendeskgarden/react-buttons'
import { Menu, Item } from '@zendeskgarden/react-dropdowns'

/** Chevron-down glyph for the "Actions" trigger end icon (Garden 16px icon). */
const ChevronDownIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <path
      fill="currentColor"
      d="M12.688 5.61a.5.5 0 01.69.718l-.066.062-5 4a.5.5 0 01-.542.054l-.082-.054-5-4a.5.5 0 01.55-.83l.074.05L8 9.359l4.688-3.75z"
    />
  </svg>
)

/**
 * "Actions" menu button. Opens a Garden `Menu` with two external-link options:
 * - "Import data" — Garden external-link `Anchor` (blue, no underline, external icon).
 *   Renders with no `href`, so it's hover-only and never navigates.
 * - "Manage fields" — Garden external-link `Anchor` (blue, no underline, external icon).
 *   Renders with no `href`, so it's hover-only and never navigates.
 */
export const ActionsMenu = () => (
  <ThemeProvider>
    <Menu
      placement="bottom-end"
      button={(props) => (
        <Button {...props}>
          Actions
          <Button.EndIcon>
            <ChevronDownIcon />
          </Button.EndIcon>
        </Button>
      )}
    >
      <Item value="import-data">
        <Anchor isExternal isUnderlined={false} externalIconLabel="(opens in a new tab)">
          Import data
        </Anchor>
      </Item>
      <Item value="manage-fields">
        <Anchor isExternal isUnderlined={false} externalIconLabel="(opens in a new tab)">
          Manage fields
        </Anchor>
      </Item>
    </Menu>
  </ThemeProvider>
)
