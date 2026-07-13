import { Button } from '@zendeskgarden/react-buttons'
import type { MouseEvent } from 'react'
import { AssetRecordsTable } from '../components/content/AssetRecordsTable'
import { PageHeader } from '../components/content/PageHeader'
import { ActionsMenu } from '../components/content/ActionsMenu'
import { assetRecords } from '../data/assetRecords'

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/**
 * Support product's "All asset records" screen showing production-like asset table.
 * This demonstrates the ITAM asset records table as it appears in production Support,
 * without the prototype-specific "Edit columns" feature.
 */
export const SupportFieldOrder = () => (
  <div
    style={{
      padding: '40px',
      color: '#2f3941',
    }}
  >
    <div style={{ marginBottom: 32 }}>
      <PageHeader
        title="All asset records"
        description="Manage and create asset records to track assets across tickets."
        learnMore={{ label: 'Learn about using assets in tickets', href: '#' }}
        actions={
          <>
            <ActionsMenu />
            <Button isPrimary onMouseDown={blockInteraction} onClick={blockInteraction}>
              Create record
            </Button>
          </>
        }
      />
    </div>
    <AssetRecordsTable records={assetRecords} />
  </div>
)
