import type { AssetRecord } from './assetRecords'

/** Identifier for a toggleable data column (every `AssetRecord` field but `id`). */
export type AssetColumnId = Exclude<keyof AssetRecord, 'id'>

/**
 * How a column's value is rendered:
 * - `text`   → plain Garden `Table.Cell`
 * - `anchor` → no-underline Garden `Anchor`
 * - `status` → custom status dot + label cell
 */
export type AssetCellType = 'text' | 'anchor' | 'status'

export interface AssetColumn {
  id: AssetColumnId
  label: string
  sortable: boolean
  cellType: AssetCellType
  /** Whether the column is shown before the user customizes via "Edit columns". */
  defaultVisible: boolean
}

/**
 * The full catalog of asset columns, in their canonical order. The first seven
 * are visible by default (production default columns for ITAM asset records).
 */
export const ASSET_COLUMNS: AssetColumn[] = [
  { id: 'name', label: 'Name', sortable: true, cellType: 'anchor', defaultVisible: true },
  { id: 'assetType', label: 'Asset type', sortable: false, cellType: 'text', defaultVisible: true },
  { id: 'model', label: 'Model', sortable: true, cellType: 'text', defaultVisible: true },
  { id: 'status', label: 'Status', sortable: false, cellType: 'status', defaultVisible: true },
  { id: 'location', label: 'Location', sortable: false, cellType: 'text', defaultVisible: true },
  { id: 'purchaseDate', label: 'Purchase date', sortable: true, cellType: 'text', defaultVisible: true },
  { id: 'user', label: 'User', sortable: false, cellType: 'anchor', defaultVisible: true },
  { id: 'organization', label: 'Organization', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'serialNumber', label: 'Serial number', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'assetTag', label: 'Asset tag', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'manufacturer', label: 'Manufacturer', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'purchaseCost', label: 'Purchase cost', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'vendor', label: 'Vendor', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'warrantyExpiration', label: 'Warranty expiration', sortable: false, cellType: 'text', defaultVisible: false },
  { id: 'externalId', label: 'External ID', sortable: false, cellType: 'text', defaultVisible: false },
]

/** Quick lookup of a column definition by id. */
export const ASSET_COLUMN_BY_ID: Record<AssetColumnId, AssetColumn> = Object.fromEntries(
  ASSET_COLUMNS.map((column) => [column.id, column]),
) as Record<AssetColumnId, AssetColumn>

/** Column ids shown before the user customizes visibility. */
export const DEFAULT_VISIBLE_COLUMN_IDS: AssetColumnId[] = ASSET_COLUMNS.filter(
  (column) => column.defaultVisible,
).map((column) => column.id)
