import type { MouseEvent, SVGProps } from 'react'
import { Anchor, Button, Checkbox, Field, IconButton, Tag } from '@zendesk-ui/react-components'
import { Breadcrumbs } from '../components/content/Breadcrumbs'
import type { Crumb } from '../components/content/Breadcrumbs'
import { FloraPageHeader } from '../components/content/FloraPageHeader'
import oktaIcon from '../assets/app-icons/okta.svg'

/** Plus glyph for the "Add connection" button's start icon (Garden 16px). */
const PlusSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M8 3v10M3 8h10" />
  </svg>
)

/** Vertical overflow ("kebab") glyph for the connection options button (20px). */
const OverflowSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" focusable="false" {...props}>
    <circle cx="10" cy="4" r="1.5" fill="currentColor" />
    <circle cx="10" cy="10" r="1.5" fill="currentColor" />
    <circle cx="10" cy="16" r="1.5" fill="currentColor" />
  </svg>
)

/** Flora success-emphasis tag color (solid dark green, auto white text). */
const SUCCESS_EMPHASIS = '#4b7d04'

interface IdpConnection {
  id: string
  /** Provider display name (fg-default, 14/600). */
  name: string
  /** Provider brand logo (bundled asset URL). */
  icon: string
  /** Number of applications synced from this provider. */
  appCount: number
  /** Sync status label shown in the emphasis tag. */
  status: string
  /** Human-readable last-sync time (fg-subtle). */
  lastSynced: string
}

const IDP_CONNECTIONS: IdpConnection[] = [
  {
    id: 'okta',
    name: 'Okta',
    icon: oktaIcon,
    appCount: 120,
    status: 'In sync',
    lastSynced: 'Last synced 3 minutes ago',
  },
]

/**
 * A single connected identity-provider row: brand logo, name + app count,
 * sync-status tag + last-sync time, and an overflow menu. White surface, 16px
 * radius, 1px `border.default` outline — built from Flora tokens/components.
 */
const IdpConnectionRow = ({ connection }: { connection: IdpConnection }) => (
  <div
    style={{
      alignSelf: 'stretch',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 20,
      background: 'var(--bg-default, #ffffff)',
      borderRadius: 16,
      outline: '1px solid var(--border-default, #dcdcda)',
      outlineOffset: -1,
    }}
  >
    <span
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        padding: 8,
        background: 'rgba(92, 105, 112, 0.08)',
        borderRadius: 4,
      }}
    >
      <img
        src={connection.icon}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        style={{ width: 16, height: 16, objectFit: 'contain', display: 'block' }}
      />
    </span>

    <div style={{ width: 240, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 600, lineHeight: '20px', color: 'var(--fg-default, #2f3941)' }}>
        {connection.name}
      </div>
      <div style={{ fontSize: 14, fontWeight: 400, lineHeight: '20px', color: 'var(--fg-subtle, #646864)' }}>
        {connection.appCount} Applications
      </div>
    </div>

    <div style={{ flex: '1 1 0', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, minWidth: 0 }}>
      <Tag hue={SUCCESS_EMPHASIS}>{connection.status}</Tag>
      <div style={{ fontSize: 14, fontWeight: 400, lineHeight: '20px', color: 'var(--fg-subtle, #646864)' }}>
        {connection.lastSynced}
      </div>
    </div>

    <IconButton
      isBasic
      aria-label={`${connection.name} connection options`}
      onMouseDown={blockInteraction}
      onClick={blockInteraction}
    >
      <OverflowSvg />
    </IconButton>
  </div>
)

// Plain-text crumbs (no `href`) matching the current-page style.
const CRUMBS: Crumb[] = [{ label: 'Applications' }, { label: 'Overview' }]

/** Prevents link navigation while leaving hover/focus styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/** Content max width (px) for the header copy and checkbox hint. */
const CONTENT_MAX_WIDTH = 600
/** Wider max width (px) for the metric cards row. */
const CARDS_MAX_WIDTH = 920

interface StatCard {
  /** Metric title (fg-default, 14/600). */
  title: string
  /** The "one big number" value (fg-default, 22/600 display). */
  value: string
  /** Optional Flora anchor beneath the number. `external` adds the link icon. */
  link?: { label: string; external?: boolean }
}

const STAT_CARDS: StatCard[] = [
  {
    title: 'Applications visible in catalog',
    value: '120',
    link: { label: 'Go to applications catalogue', external: true },
  },
  {
    title: 'Synced applications',
    value: '120',
    link: { label: 'Manage applications' },
  },
  {
    title: 'Synced groups',
    value: '80',
  },
]

/**
 * A single Overview metric card: title, one big number, and a Flora anchor.
 * White surface, 16px radius, 1px `border.default` outline, built from Flora
 * color/text tokens.
 */
const StatCardTile = ({ card }: { card: StatCard }) => (
  <div
    style={{
      flex: '1 1 0',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 12,
      padding: '20px 32px',
      background: 'var(--bg-default, #ffffff)',
      borderRadius: 16,
      outline: '1px solid var(--border-default, #dcdcda)',
      outlineOffset: -1,
    }}
  >
    <div
      style={{
        fontSize: 14,
        fontWeight: 600,
        lineHeight: '20px',
        color: 'var(--fg-default, #2f3941)',
      }}
    >
      {card.title}
    </div>

    <div
      style={{
        fontSize: 22,
        fontWeight: 600,
        lineHeight: '28px',
        letterSpacing: '0.35px',
        color: 'var(--fg-default, #2f3941)',
      }}
    >
      {card.value}
    </div>

    {card.link && (
      <Anchor
        isExternal={card.link.external}
        isUnderlined
        externalIconLabel={card.link.external ? '(opens in a new tab)' : undefined}
        style={{ fontSize: 14, textDecorationSkipInk: 'none' }}
        onMouseDown={blockInteraction}
        onClick={blockInteraction}
      >
        {card.link.label}
      </Anchor>
    )}
  </div>
)

/**
 * Applications "Overview" screen: breadcrumbs, the page header, then (after the
 * 32px header gap) a Flora checkbox for the applications feature, and — 40px
 * below it — a row of three metric cards. The checkbox is illustrative: it
 * stays checked (controlled + read-only) and never toggles to unchecked.
 */
export const Overview = () => (
  <div
    style={{
      padding: '20px 40px',
      color: '#2f3941',
    }}
  >
    <Breadcrumbs items={CRUMBS} />

    <div style={{ marginTop: 20, marginBottom: 32 }}>
      <FloraPageHeader
        title="Applications overview"
        description="Centralize your SaaS and AI application inventory and manage access."
      />
    </div>

    <Field style={{ maxWidth: CONTENT_MAX_WIDTH }}>
      <Checkbox checked readOnly>
        <Field.Label>Turn on applications</Field.Label>
        <Field.Hint>
          To connect your IdP and sync applications, enable employees to request access, and allow
          agents to provision access.
        </Field.Hint>
      </Checkbox>
    </Field>

    <div
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: 12,
        marginTop: 40,
        width: '100%',
        maxWidth: CARDS_MAX_WIDTH,
      }}
    >
      {STAT_CARDS.map((card) => (
        <StatCardTile key={card.title} card={card} />
      ))}
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        marginTop: 64,
        width: '100%',
        maxWidth: CARDS_MAX_WIDTH,
      }}
    >
      <div
        style={{
          flex: '1 1 0',
          minWidth: 0,
          fontSize: 18,
          fontWeight: 400,
          lineHeight: '24px',
          color: 'var(--fg-default, #2f3941)',
        }}
      >
        Connected identity provider(s)
      </div>

      <Button size="small" onMouseDown={blockInteraction} onClick={blockInteraction}>
        <Button.StartIcon>
          <PlusSvg />
        </Button.StartIcon>
        Add connection
      </Button>
    </div>

    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        marginTop: 20,
        width: '100%',
        maxWidth: CARDS_MAX_WIDTH,
      }}
    >
      {IDP_CONNECTIONS.map((connection) => (
        <IdpConnectionRow key={connection.id} connection={connection} />
      ))}
    </div>
  </div>
)
