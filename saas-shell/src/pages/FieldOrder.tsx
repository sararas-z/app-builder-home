import type { MouseEvent } from 'react'
import { Button } from '@zendesk-ui/react-components'
import { Breadcrumbs } from '../components/content/Breadcrumbs'
import type { Crumb } from '../components/content/Breadcrumbs'
import { FloraPageHeader } from '../components/content/FloraPageHeader'
import { FloraAssetFieldsTable } from '../components/content/FloraAssetFieldsTable'

// All crumbs are rendered as plain text (no `href`) so they match the
// current-page style rather than appearing as links.
const CRUMBS: Crumb[] = [
  { label: 'Applications' },
  { label: 'Managed applications' },
]

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/**
 * Admin center "Managed applications" screen. Keeps the breadcrumb trail, then
 * renders the page header, action button, search, application count, and the
 * table — all built with Flora components (`@zendesk-ui/react-components`).
 *
 * The header action is illustrative only: it's hoverable but inert.
 */
export const FieldOrder = () => (
  <div
    style={{
      padding: '20px 40px',
      color: '#2f3941',
    }}
  >
    <Breadcrumbs items={CRUMBS} />

    {/* 20px (md) separation between the breadcrumbs and the header. */}
    <div style={{ marginTop: 20, marginBottom: 32 }}>
      <FloraPageHeader
        title="Managed applications"
        description="Manage your active application inventory. Monitor connected applications and control access permissions."
        actions={
          <Button onMouseDown={blockInteraction} onClick={blockInteraction}>
            Visit Help Center
          </Button>
        }
      />
    </div>

    <FloraAssetFieldsTable />
  </div>
)
