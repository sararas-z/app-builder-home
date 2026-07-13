import {
  useMemo,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  type SVGProps,
  type UIEvent,
} from 'react'
import { DEFAULT_THEME, ThemeProvider, getColor } from '@zendeskgarden/react-theming'
import { Anchor, Button } from '@zendeskgarden/react-buttons'
import { Table } from '@zendeskgarden/react-tables'
import { Checkbox, Field, Label, MediaInput } from '@zendeskgarden/react-forms'
import { LaptopPhoneIcon } from '../shared/icons'
import type { AssetRecord, AssetStatus } from '../../data/assetRecords'
import {
  ASSET_COLUMN_BY_ID,
  DEFAULT_VISIBLE_COLUMN_IDS,
  type AssetColumn,
  type AssetColumnId,
} from '../../data/assetColumns'

/**
 * Magnifying-glass glyph for the search input's start icon (Garden 16px).
 * Spreads incoming props so Garden's `MediaInput`/icon wrapper can apply its
 * sizing, color, and spacing className (otherwise the icon loses its gap/color).
 */
const SearchSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <circle cx="6" cy="6" r="5.5" fill="none" stroke="currentColor" />
    <path stroke="currentColor" strokeLinecap="round" d="M15 15l-5-5" />
  </svg>
)

/** Sliders glyph for the "Filters" button end icon (Garden 16px adjust). */
const AdjustSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <g fill="none" stroke="currentColor">
      <circle cx="4.5" cy="6.5" r="2" />
      <circle cx="11.5" cy="9.5" r="2" />
      <path strokeLinecap="round" d="M4.5.5v2m0 8v5m7-15v5m0 8v2" />
    </g>
  </svg>
)

/**
 * Frozen-column layout: the leading selection + asset-icon cells and the first
 * data column stay pinned to the left while the rest of the table scrolls
 * horizontally behind them (Garden's recommended pattern: an `overflow-x: auto`
 * wrapper + `position: sticky` cells with a background and z-index).
 */
const CHECKBOX_W = 44
const ICON_W = 56
const FIRST_COL_W = 220
const DATA_COL_W = 180
/** Cumulative left offsets for each pinned cell. */
const CHECKBOX_LEFT = 0
const ICON_LEFT = CHECKBOX_W
const FIRST_COL_LEFT = CHECKBOX_W + ICON_W

const BORDER_DEFAULT = getColor({ theme: DEFAULT_THEME, variable: 'border.default' })
const BORDER_SUBTLE = getColor({ theme: DEFAULT_THEME, variable: 'border.subtle' })
/** Garden's row-hover tint (a translucent `background.primaryEmphasis`). */
const ROW_HOVER_BG = getColor({
  theme: DEFAULT_THEME,
  variable: 'background.primaryEmphasis',
  transparency: DEFAULT_THEME.opacity[100],
})

/** Flattens an `rgba()` color onto a white base so we get an opaque equivalent. */
const flattenOnWhite = (rgba: string): string => {
  const match = rgba.match(/rgba?\(([^)]+)\)/)
  if (!match) return rgba
  const parts = match[1].split(',').map((value) => Number.parseFloat(value.trim()))
  const [r, g, b, a = 1] = parts
  const mix = (channel: number) => Math.round(255 * (1 - a) + channel * a)
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`
}

/** Opaque equivalent of the row-hover tint over white, used on the pinned cells. */
const ROW_HOVER_SOLID = flattenOnWhite(ROW_HOVER_BG)

/**
 * `position: sticky` on table cells is ignored when the table uses
 * `border-collapse: collapse` (Garden's default), so we switch the table to
 * `border-collapse: separate` and re-create the body row separators as cell
 * bottom borders (Garden draws them on the `<tr>`, which `separate` drops).
 * Header cells keep their own bottom line, which Garden renders as an inset
 * box-shadow on the cell — so we must NOT add a border there (it would double).
 *
 * The pinned cells need an opaque background so the scrolling content can't
 * bleed through, which hides Garden's translucent row-hover tint (painted on the
 * `<tr>`). We give them a solid white base and swap to an opaque equivalent of
 * the hover tint on hover, using `background-color` so it transitions in lockstep
 * with the row (a gradient `background-image` is not animatable).
 */
const TABLE_CSS = `
.asset-records-scroll [data-garden-id="tables.cell"] {
  border-bottom: 1px solid ${BORDER_SUBTLE};
}
.asset-records-scroll .frozen-cell {
  background-color: #fff;
  transition: background-color 0.1s ease-in-out, border-color 0.25s ease-in-out,
    box-shadow 0.1s ease-in-out;
}
.asset-records-scroll [data-garden-id="tables.row"]:hover .frozen-cell {
  background-color: ${ROW_HOVER_SOLID};
}
`

/** Grey filled dot ("Unavailable" style), shared by On hold and Under repair. */
const UNAVAILABLE_DOT: CSSProperties = { backgroundColor: '#b0b8be' }
/** Hollow grey ring, shared by Retired and Missing. */
const RETIRED_DOT: CSSProperties = { backgroundColor: 'transparent', border: '1.5px solid #68737d' }

/**
 * Visual style for each 12px status dot:
 * - In use → `fg-primary` blue, Available → `fg-success` green
 * - On hold / Under repair → grey filled ("Unavailable") dot
 * - Retired / Missing → hollow grey ring
 */
const STATUS_DOT: Record<AssetStatus, CSSProperties> = {
  'In use': { backgroundColor: '#1f73b7' },
  Available: { backgroundColor: '#037f52' },
  'On hold': UNAVAILABLE_DOT,
  'Under repair': UNAVAILABLE_DOT,
  Retired: RETIRED_DOT,
  Missing: RETIRED_DOT,
}

/** Custom status cell content: a colored dot followed by the status label. */
const StatusValue = ({ status }: { status: AssetStatus }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    <span
      aria-hidden="true"
      style={{
        width: 12,
        height: 12,
        borderRadius: '50%',
        flexShrink: 0,
        boxSizing: 'border-box',
        ...STATUS_DOT[status],
      }}
    />
    {status}
  </span>
)

/** Asset icon cell: laptop glyph inside a subtle rounded square. */
const AssetIcon = () => (
  <span
    aria-hidden="true"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 24,
      height: 24,
      borderRadius: 4,
      background: 'rgba(92, 105, 112, 0.08)',
    }}
  >
    <LaptopPhoneIcon style={{ width: 16, height: 16, color: '#5c6970' }} />
  </span>
)

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/** Renders a single data cell's content based on the column's cell type. */
const renderCellValue = (column: AssetColumn, record: AssetRecord): ReactNode => {
  if (column.cellType === 'status') {
    return <StatusValue status={record.status} />
  }
  const value = record[column.id]
  if (column.cellType === 'anchor' && value !== '-') {
    return (
      <Anchor href="#" isUnderlined={false} onClick={blockInteraction}>
        {value}
      </Anchor>
    )
  }
  return value
}

type SortDirection = 'asc' | 'desc'

interface AssetRecordsTableProps {
  records: AssetRecord[]
  /** Ordered ids of the columns to show; defaults to the standard visible set. */
  visibleColumnIds?: AssetColumnId[]
}

/**
 * Garden "Asset records" table: a search field + Filters button, a record
 * counter, and a sortable Garden table. The visible columns are data-driven
 * via `visibleColumnIds` (see `assetColumns`), so the "Edit columns" drawer can
 * add/remove/reorder them. Every column uses Garden table cells; only the
 * Status column is a custom dot + label. Wrapped in Garden's `ThemeProvider` so
 * the styled Garden primitives resolve their theme.
 */
export const AssetRecordsTable = ({
  records,
  visibleColumnIds = DEFAULT_VISIBLE_COLUMN_IDS,
}: AssetRecordsTableProps) => {
  const [column, setColumn] = useState<AssetColumnId | null>(null)
  const [direction, setDirection] = useState<SortDirection>('asc')
  // Whether the table has been scrolled right at all — used to reveal the
  // shadow that separates the pinned columns from the scrolling content.
  const [isScrolled, setIsScrolled] = useState(false)

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    setIsScrolled(event.currentTarget.scrollLeft > 0)
  }

  /** Style for a left-pinned (frozen) cell. */
  const frozenCell = (
    left: number,
    width: number,
    options: { header?: boolean; boundary?: boolean } = {},
  ): CSSProperties => {
    const shadows: string[] = []
    // Header cells draw their bottom line via an inset box-shadow (Garden's
    // default), which our inline style would otherwise wipe out — re-add it.
    if (options.header) shadows.push(`inset 0 -1px 0 ${BORDER_DEFAULT}`)
    // Right-edge shadow that appears once the user scrolls behind the pinned
    // columns, signalling there is more content underneath.
    if (options.boundary && isScrolled) shadows.push('6px 0 8px -6px rgba(0, 0, 0, 0.2)')
    return {
      position: 'sticky',
      left,
      width,
      // The opaque base background lives in the `.frozen-cell` CSS rule so the
      // row-hover tint can transition via `background-color` (gradient
      // `background-image` is not animatable, which caused the hover lag).
      zIndex: options.header ? 3 : 2,
      boxShadow: shadows.length > 0 ? shadows.join(', ') : undefined,
    }
  }

  const columns = useMemo(
    () =>
      visibleColumnIds
        .map((id) => ASSET_COLUMN_BY_ID[id])
        .filter((definition): definition is AssetColumn => Boolean(definition)),
    [visibleColumnIds],
  )

  const sortedRecords = useMemo(() => {
    if (column === null) {
      return records
    }
    const factor = direction === 'asc' ? 1 : -1
    return [...records].sort((a, b) => a[column].localeCompare(b[column]) * factor)
  }, [records, column, direction])

  // Force the table wider than its leading + first column so the remaining
  // columns overflow and scroll horizontally behind the pinned cells.
  const tableMinWidth =
    CHECKBOX_W + ICON_W + FIRST_COL_W + DATA_COL_W * Math.max(0, columns.length - 1)

  const sortFor = (target: AssetColumnId): SortDirection | undefined =>
    column === target ? direction : undefined

  const handleSort = (target: AssetColumnId) => {
    if (column === target) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setColumn(target)
      setDirection('asc')
    }
  }

  return (
    <ThemeProvider>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 8,
            marginBottom: 20,
            width: 400,
          }}
        >
          <Field style={{ flex: 1 }}>
            <Label>Search asset records</Label>
            <MediaInput start={<SearchSvg />} placeholder="Search" />
          </Field>
          <Button onMouseDown={blockInteraction} onClick={blockInteraction}>
            Filters
            <Button.EndIcon>
              <AdjustSvg />
            </Button.EndIcon>
          </Button>
        </div>

        <div style={{ marginBottom: 8, color: '#49545c', fontSize: 14, lineHeight: '20px' }}>
          {records.length} records
        </div>

        <div className="asset-records-scroll" style={{ width: '100%', overflowX: 'auto' }} onScroll={handleScroll}>
          <style>{TABLE_CSS}</style>
          <Table style={{ minWidth: tableMinWidth, borderCollapse: 'separate', borderSpacing: 0 }}>
            <Table.Head>
              <Table.HeaderRow>
                <Table.HeaderCell
                  className="frozen-cell"
                  style={frozenCell(CHECKBOX_LEFT, CHECKBOX_W, { header: true })}
                >
                  <Field>
                    <Checkbox>
                      <Label hidden>Select all</Label>
                    </Checkbox>
                  </Field>
                </Table.HeaderCell>
                <Table.HeaderCell
                  aria-label="Asset icon"
                  className="frozen-cell"
                  style={frozenCell(ICON_LEFT, ICON_W, { header: true })}
                />
                {columns.map((definition, index) => {
                  const frozen = index === 0
                  const style = frozen
                    ? frozenCell(FIRST_COL_LEFT, FIRST_COL_W, { header: true, boundary: true })
                    : undefined
                  return definition.sortable ? (
                    <Table.SortableCell
                      key={definition.id}
                      sort={sortFor(definition.id)}
                      onClick={() => handleSort(definition.id)}
                      cellProps={style ? { style, className: 'frozen-cell' } : undefined}
                    >
                      {definition.label}
                    </Table.SortableCell>
                  ) : (
                    <Table.HeaderCell
                      key={definition.id}
                      className={frozen ? 'frozen-cell' : undefined}
                      style={style}
                    >
                      {definition.label}
                    </Table.HeaderCell>
                  )
                })}
              </Table.HeaderRow>
            </Table.Head>
            <Table.Body>
              {sortedRecords.map((record) => (
                <Table.Row key={record.id}>
                  <Table.Cell className="frozen-cell" style={frozenCell(CHECKBOX_LEFT, CHECKBOX_W)}>
                    <Field>
                      <Checkbox>
                        <Label hidden>Select {record.name}</Label>
                      </Checkbox>
                    </Field>
                  </Table.Cell>
                  <Table.Cell className="frozen-cell" style={frozenCell(ICON_LEFT, ICON_W)}>
                    <AssetIcon />
                  </Table.Cell>
                  {columns.map((definition, index) => (
                    <Table.Cell
                      key={definition.id}
                      className={index === 0 ? 'frozen-cell' : undefined}
                      style={
                        index === 0
                          ? frozenCell(FIRST_COL_LEFT, FIRST_COL_W, { boundary: true })
                          : undefined
                      }
                    >
                      {renderCellValue(definition, record)}
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </div>
      </div>
    </ThemeProvider>
  )
}
