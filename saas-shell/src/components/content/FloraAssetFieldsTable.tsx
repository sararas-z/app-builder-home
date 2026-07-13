import { useMemo, useState, type MouseEvent, type SVGProps } from 'react'
import { Button, Field, MediaInput, Table, Tag } from '@zendesk-ui/react-components'
import { APPLICATIONS } from '../../data/applications'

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

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/** Max category tags shown per cell (Garden basic-formatting guidance). */
const MAX_CATEGORY_TAGS = 2

/**
 * The leading logo column and the Name column are pinned (px). With
 * `table-layout: fixed`, the remaining columns (Description, Categories,
 * Source) have no explicit width, so they split the leftover space evenly and
 * flex as the viewport width changes.
 */
const ICON_COL_W = 56
const NAME_COL_W = 224

/**
 * Flora draws body-row separators on the `<tr>`, which `border-collapse:
 * separate` drops. We switch to `separate` (cleaner, consistent cell rendering)
 * and re-create the row separators as a bottom border on each body cell
 * (Flora `border.subtle`).
 *
 * Header cells use the Default cell size (10px/12px padding, `border.default`
 * bottom line) rather than the Large body size. Flora's sortable cell (a
 * button) and its plain header cell would otherwise use different vertical
 * padding, so we normalize both to the same Default padding and center the
 * labels, keeping every column header on one baseline.
 */
const BORDER_SUBTLE = '#eae9e8'
const TABLE_CSS = `
.app-applications-table [data-garden-id="tables.cell"] {
  border-bottom: 1px solid ${BORDER_SUBTLE};
  vertical-align: top;
}
.app-applications-table [data-garden-id="tables.header_cell"] {
  vertical-align: middle;
  height: auto;
  padding: 10px 12px;
}
.app-applications-table [data-garden-id="tables.header_row"] {
  height: auto;
}
`

/** Columns that support click-to-sort. */
type SortColumn = 'name' | 'source'
type SortDirection = 'asc' | 'desc'

/**
 * Managed applications table: a search field + Filters button, an application
 * counter, and a Garden `Table` (large size). Columns: a brand-logo column,
 * Name (sortable), Description, Categories (Flora pill tags, max two), and
 * Source (sortable). Styling mirrors the "column-visibility" reference table:
 * a `ThemeProvider`, `border-collapse: separate` with cell bottom borders, a
 * fixed leading column, and a flexing Description column.
 */
export const FloraAssetFieldsTable = () => {
  const [sort, setSort] = useState<{
    column: SortColumn
    direction: SortDirection
  } | null>(null)

  // Cycle a column through asc → desc → unsorted, keeping a single active column.
  const toggleSort = (column: SortColumn) =>
    setSort((current) => {
      if (current?.column !== column) return { column, direction: 'asc' }
      if (current.direction === 'asc') return { column, direction: 'desc' }
      return null
    })

  const rows = useMemo(() => {
    if (!sort) return APPLICATIONS
    const sorted = [...APPLICATIONS].sort((a, b) =>
      a[sort.column].localeCompare(b[sort.column]),
    )
    return sort.direction === 'desc' ? sorted.reverse() : sorted
  }, [sort])

  const sortFor = (column: SortColumn) =>
    sort?.column === column ? sort.direction : undefined

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 20, width: 400 }}>
        <Field style={{ flex: 1 }}>
          <Field.Label>Search applications</Field.Label>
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
        {APPLICATIONS.length} applications
      </div>

      <div className="app-applications-table" style={{ width: '100%' }}>
        <style>{TABLE_CSS}</style>
          <Table size="large" style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: 0 }}>
            <Table.Head>
              <Table.HeaderRow>
                <Table.HeaderCell aria-label="Icon" style={{ width: ICON_COL_W }} />
                <Table.SortableCell
                  sort={sortFor('name')}
                  onClick={() => toggleSort('name')}
                  cellProps={{ style: { width: NAME_COL_W } }}
                >
                  Name
                </Table.SortableCell>
                <Table.HeaderCell>Description</Table.HeaderCell>
                <Table.HeaderCell>Categories</Table.HeaderCell>
                <Table.SortableCell
                  sort={sortFor('source')}
                  onClick={() => toggleSort('source')}
                >
                  Source
                </Table.SortableCell>
              </Table.HeaderRow>
            </Table.Head>
            <Table.Body>
              {rows.map((application) => (
                <Table.Row key={application.id}>
                  <Table.Cell style={{ width: ICON_COL_W }}>
                    {/* 20x20 brand logo from the provider catalog, centered in the cell. */}
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={application.icon}
                        alt=""
                        aria-hidden="true"
                        width={20}
                        height={20}
                        style={{ flexShrink: 0, width: 20, height: 20, objectFit: 'contain' }}
                      />
                    </span>
                  </Table.Cell>
                  <Table.Cell style={{ width: NAME_COL_W }}>{application.name}</Table.Cell>
                  <Table.Cell>{application.description}</Table.Cell>
                  <Table.Cell>
                    <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, minWidth: 0 }}>
                      {application.categories.slice(0, MAX_CATEGORY_TAGS).map((category, index) => (
                        <Tag key={`${category}-${index}`} isPill>
                          {category}
                        </Tag>
                      ))}
                    </span>
                  </Table.Cell>
                  <Table.Cell>{application.source}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
        </Table>
      </div>
    </div>
  )
}
