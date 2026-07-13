import type { ReactNode } from 'react'
import { Anchor } from '@zendesk-ui/react-components'

export interface FloraPageHeaderProps {
  /** Page title rendered as the top-level heading. */
  title: ReactNode
  /** Supporting copy shown beneath the title. */
  description?: ReactNode
  /** External "Learn about…" link shown under the description. */
  learnMore?: { label: string; href: string }
  /** Right-aligned action controls (e.g. Flora buttons). */
  actions?: ReactNode
}

/**
 * Flora "Page header" — title + description + external learn link on the left,
 * with a right-aligned action group. Mirrors the Garden `PageHeader` layout but
 * is built from Flora primitives (`@zendesk-ui/react-components`); it relies on
 * the surrounding `Product isFlora` theme rather than wrapping its own provider.
 */
export const FloraPageHeader = ({ title, description, learnMore, actions }: FloraPageHeaderProps) => (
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
          maxWidth: 600,
          fontSize: 26,
          fontWeight: 400,
          lineHeight: '32px',
          letterSpacing: '0.354px',
          color: 'var(--fg-default, #2f3941)',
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
                maxWidth: 600,
                fontSize: 14,
                fontWeight: 400,
                lineHeight: '20px',
                letterSpacing: '-0.154px',
                color: 'var(--fg-default, #2f3941)',
              }}
            >
              {description}
            </p>
          )}
          {learnMore && (
            <Anchor
              isExternal
              isUnderlined
              externalIconLabel="(opens in a new tab)"
              // `skip-ink: none` keeps the underline continuous through letters
              // whose glyphs touch the baseline (e.g. the foot of a capital "L"),
              // which `auto` would otherwise leave a gap around.
              style={{ marginTop: 4, fontSize: 14, textDecorationSkipInk: 'none' }}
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
)
