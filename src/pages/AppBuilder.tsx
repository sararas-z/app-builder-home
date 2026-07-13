import type { MouseEvent } from 'react'
import { Button } from '@zendesk-ui/react-components'
import { Breadcrumbs } from '../components/content/Breadcrumbs'
import type { Crumb } from '../components/content/Breadcrumbs'
import { AppBuilderTable } from '../components/content/AppBuilderTable'
import { appBuilderApps } from '../data/appBuilderData'
import { Icon } from '../components/shared/Icon'
import newWindowIcon from '@zendeskgarden/svg-icons/src/12/new-window-stroke.svg?raw'

const CRUMBS: Crumb[] = [
  { label: 'Apps and integrations' },
  { label: 'Apps' },
  { label: 'App builder' },
]

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/**
 * Admin center "App builder" screen showing the list of apps.
 */
export const AppBuilder = () => (
  <div
    style={{
      padding: '20px 40px',
      color: '#2f3941',
    }}
  >
    <Breadcrumbs items={CRUMBS} />

    <div
      style={{
        marginTop: 20,
        marginBottom: 32,
        display: 'flex',
        gap: 24,
        alignItems: 'flex-start',
      }}
    >
      {/* Left side: Header content */}
      <div style={{ flex: 1 }}>
        <h1
          style={{
            margin: 0,
            maxWidth: 560,
            fontSize: 26,
            fontWeight: 400,
            lineHeight: '32px',
            letterSpacing: '0.354px',
            color: 'var(--fg-default, #2f3941)',
            marginBottom: 8,
          }}
        >
          App builder
        </h1>

        <p
          style={{
            margin: 0,
            maxWidth: 560,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '20px',
            letterSpacing: '-0.154px',
            color: 'var(--fg-default, #2f3941)',
            marginBottom: 4,
          }}
        >
          Equip your agents with the tools they need to work faster. Start a conversation, and let our generative AI-powered app builder do the coding, so you can test and go.{' '}
          <a
            href="#"
            style={{
              color: '#1f73b7',
              textDecoration: 'underline',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
            onMouseDown={blockInteraction}
            onClick={blockInteraction}
          >
            Learn about app builder
            <Icon svg={newWindowIcon} style={{ width: 12, height: 12, verticalAlign: 'middle', marginLeft: 2 }} />
          </a>
        </p>
      </div>

      {/* Right side: Conversation card and button */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          alignItems: 'flex-end',
        }}
      >
        <Button isPrimary onMouseDown={blockInteraction} onClick={blockInteraction}>
          Start a conversation
        </Button>

        <div
          style={{
            padding: '16px',
            backgroundColor: '#ffffff',
            borderRadius: 4,
            border: '1px solid #d8dcde',
            minWidth: 240,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>
            Conversation remaining
          </div>
          <div style={{ color: '#68737d', fontSize: 14 }}>14 of 20</div>
        </div>
      </div>
    </div>

    <AppBuilderTable apps={appBuilderApps} />
  </div>
)
