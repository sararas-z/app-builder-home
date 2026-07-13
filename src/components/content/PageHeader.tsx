import type { ReactNode } from 'react'
import { ThemeProvider } from '@zendeskgarden/react-theming'
import { Anchor } from '@zendeskgarden/react-buttons'

export interface PageHeaderProps {
  /** Page title rendered as the top-level heading. */
  title: ReactNode
  /** Supporting copy shown beneath the title. */
  description?: ReactNode
  /** External "Learn about…" link shown under the description. */
  learnMore?: { label: string; href: string }
  /** Right-aligned action controls (e.g. Garden buttons). */
  actions?: ReactNode
}

/**
 * Garden "Page header" — title + description + external learn link on the left,
 * with a right-aligned action group. Mirrors the Figma `🌸 Page header` layout
 * but is built entirely from Garden primitives (no Flora). Wrapped in Garden's
 * `ThemeProvider` so the styled `Anchor`/`Button` children resolve their theme.
 */
export const PageHeader = ({ title, description, learnMore, actions }: PageHeaderProps) => (
  <ThemeProvider>
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
        width: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: '1 0 0',
          flexDirection: 'column',
          gap: 4,
          minWidth: 0,
        }}
      >
        <h1
          style={{
            margin: 0,
            maxWidth: 560,
            fontSize: 26,
            fontWeight: 400,
            lineHeight: '32px',
            letterSpacing: '0.354px',
            color: '#2f3941',
          }}
        >
          {title}
        </h1>

        {(description || learnMore) && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            {description && (
              <p
                style={{
                  margin: 0,
                  maxWidth: 560,
                  fontSize: 14,
                  fontWeight: 400,
                  lineHeight: '20px',
                  letterSpacing: '-0.154px',
                  color: '#2f3941',
                }}
              >
                {description}
              </p>
            )}
            {learnMore && (
              <Anchor
                isExternal
                externalIconLabel="(opens in a new tab)"
                style={{ marginTop: 4, fontSize: 14 }}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => e.preventDefault()}
              >
                {learnMore.label}
              </Anchor>
            )}
          </div>
        )}
      </div>

      {actions && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          {actions}
        </div>
      )}
    </div>
  </ThemeProvider>
)
