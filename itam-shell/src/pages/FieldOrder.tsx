import type { MouseEvent } from 'react'
import { Button } from '@zendesk-ui/react-components'
import { Breadcrumbs } from '../components/content/Breadcrumbs'
import type { Crumb } from '../components/content/Breadcrumbs'
import { FloraPageHeader } from '../components/content/FloraPageHeader'
import { FloraAssetFieldsTable } from '../components/content/FloraAssetFieldsTable'
import { assetFields } from '../data/assetFields'

// All crumbs are rendered as plain text (no `href`) so "IT assets" and "Assets"
// match the current-page "Asset fields" style rather than appearing as links.
const CRUMBS: Crumb[] = [
  { label: 'IT assets' },
  { label: 'Assets' },
  { label: 'Asset fields' },
]

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/**
 * Admin center "Asset fields" screen. Keeps the breadcrumb trail, then renders
 * the page header, action buttons, search, field count, and the asset fields
 * table — all built with Flora components (`@zendesk-ui/react-components`).
 *
 * The header actions are illustrative only: they're hoverable but inert. In
 * particular the "Edit field order" button intentionally does not open the
 * field-order editing flow (drawer/edit page); it's a static affordance.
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
        title="Asset fields"
        description="Fields add more detail to your asset records. All asset records share standard fields. Agents can access the info whenever an asset appears in a ticket."
        learnMore={{ label: 'Learn about asset fields', href: '#' }}
        actions={
          <>
            <Button isBasic isPill onMouseDown={blockInteraction} onClick={blockInteraction}>
              Edit field order
            </Button>
            <Button isPrimary onMouseDown={blockInteraction} onClick={blockInteraction}>
              Add field
            </Button>
          </>
        }
      />
    </div>

    <FloraAssetFieldsTable fields={assetFields} />
  </div>
)
