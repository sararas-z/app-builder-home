import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode, type SVGProps } from 'react'
import {
  Anchor,
  Button,
  Field,
  IconButton,
  Item,
  ItemGroup,
  MediaInput,
  Menu,
  Table,
  Tag,
  Tooltip,
  type ISelectedItem,
} from '@zendesk-ui/react-components'
import type { AssetField } from '../../data/assetFields'

/** Magnifying-glass glyph for the search input's start icon (16px). */
const SearchSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <circle cx="6" cy="6" r="5.5" fill="none" stroke="currentColor" />
    <path stroke="currentColor" strokeLinecap="round" d="M15 15l-5-5" />
  </svg>
)

/** Sliders glyph for the "Filters" button end icon (16px adjust). */
const AdjustSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <g fill="none" stroke="currentColor">
      <circle cx="4.5" cy="6.5" r="2" />
      <circle cx="11.5" cy="9.5" r="2" />
      <path strokeLinecap="round" d="M4.5.5v2m0 8v5m7-15v5m0 8v2" />
    </g>
  </svg>
)

/** Columns glyph for the show/hide-columns menu trigger (16px). */
const ColumnsSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" focusable="false" {...props}>
    <g fill="none" stroke="currentColor">
      <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
      <path d="M6 2.5v11M10 2.5v11" />
    </g>
  </svg>
)

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => event.preventDefault()

/**
 * The "Custom" tag uses Flora's subtle kale tag tokens (light teal background,
 * dark teal text). Garden's `hue` prop only renders solid emphasis tags, so we
 * apply the tokens directly to match the design.
 */
const CUSTOM_TAG_STYLE = { backgroundColor: 'var(--tag-bg-info, #daeded)', color: 'var(--tag-fg-info, #063940)' }

/** Ids of the columns that can be toggled via the show/hide-columns menu. */
type ColumnId = 'fieldType' | 'assetTypes' | 'fieldKey' | 'tag' | 'created' | 'updated' | 'description'
type SortColumn = 'name' | ColumnId
type SortDirection = 'asc' | 'desc'

interface ColumnDef {
  id: ColumnId
  label: string
  render: (field: AssetField) => ReactNode
  compare: (a: AssetField, b: AssetField) => number
}

const byText = (key: 'fieldType' | 'fieldKey' | 'tag' | 'description') => (a: AssetField, b: AssetField) =>
  a[key].localeCompare(b[key])
const byDate = (key: 'created' | 'updated') => (a: AssetField, b: AssetField) =>
  new Date(a[key]).getTime() - new Date(b[key]).getTime()

/**
 * Renders the Asset types column following Garden's tag wrapping/overflow
 * guidance (https://garden.zendesk.com/patterns/tables/basic-formatting):
 * - Show up to the first 2 tags, left-aligned with 8px spacing.
 * - Tags wrap onto a new line when they don't fit side by side, so the row
 *   grows vertically instead of bleeding into the next column.
 * - A single tag that on its own exceeds the cell width truncates with an
 *   ellipsis (+ `title` on hover).
 * - Only when there are more than 2 tags do we collapse the remainder into a
 *   "+N more" link. Hovering (or focusing) it shows a regular Flora `Tooltip`
 *   listing the remaining tags as pills; it disappears on mouse-out/blur.
 */
const AssetTypesCell = ({ assetTypes }: { assetTypes: string[] }) => {
  const visibleTags = assetTypes.slice(0, 2)
  const hiddenTags = assetTypes.slice(2)
  const hiddenCount = hiddenTags.length

  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, minWidth: 0 }}>
      {visibleTags.map((assetType) => (
        <Tag key={assetType} isPill style={{ maxWidth: '100%' }}>
          <span
            title={assetType}
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              display: 'block',
            }}
          >
            {assetType}
          </span>
        </Tag>
      ))}
      {hiddenCount > 0 && (
        <Tooltip
          type="light"
          size="medium"
          content={
            <div
              className="asset-types-tip"
              style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 200 }}
            >
              {hiddenTags.map((assetType) => (
                <Tag key={assetType} isPill>
                  {assetType}
                </Tag>
              ))}
            </div>
          }
        >
          <Anchor
            href="#"
            isUnderlined={false}
            style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
            onClick={blockInteraction}
            aria-label={`Show ${hiddenCount} more asset ${hiddenCount === 1 ? 'type' : 'types'}`}
          >
            +{hiddenCount} more
          </Anchor>
        </Tooltip>
      )}
    </span>
  )
}

/**
 * Truncates a single long token (e.g. a field key) with an ellipsis and exposes
 * the full value via a `title` tooltip — Garden's recommended treatment for
 * content that can't wrap onto a second line.
 */
const TruncatedText = ({ text }: { text: string }) => (
  <span
    title={text}
    style={{
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      display: 'block',
    }}
  >
    {text}
  </span>
)

/**
 * Toggleable columns, in display order. The "Show and hide columns" menu lists
 * these in the same order, and the table renders the visible ones left to right
 * between the (fixed) Name column and the (fixed) menu column.
 */
const COLUMNS: ColumnDef[] = [
  {
    id: 'fieldType',
    label: 'Field type',
    render: (f) => f.fieldType,
    compare: byText('fieldType')
  },
  {
    id: 'assetTypes',
    label: 'Asset types',
    render: (f) => <AssetTypesCell assetTypes={f.assetTypes} />,
    compare: (a, b) => a.assetTypes.join(', ').localeCompare(b.assetTypes.join(', ')),
  },
  {
    id: 'fieldKey',
    label: 'Field key',
    render: (f) => <TruncatedText text={f.fieldKey} />,
    compare: byText('fieldKey')
  },
  {
    id: 'tag',
    label: 'Tag',
    render: (f) => (
      <Tag
        isPill
        title={f.tag}
        style={{ maxWidth: '100%', ...(f.tag === 'Custom' ? CUSTOM_TAG_STYLE : {}) }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
          {f.tag}
        </span>
      </Tag>
    ),
    compare: byText('tag'),
  },
  {
    id: 'created',
    label: 'Created',
    render: (f) => f.created,
    compare: byDate('created')
  },
  {
    id: 'updated',
    label: 'Updated',
    render: (f) => f.updated,
    compare: byDate('updated')
  },
  {
    id: 'description',
    label: 'Description',
    render: (f) => f.description,
    compare: byText('description')
  },
]

/** Columns visible by default; the rest start hidden. */
const DEFAULT_VISIBLE: ColumnId[] = ['fieldType', 'assetTypes', 'fieldKey', 'tag']

/** Fixed width reserved for the trailing show/hide-columns (icon) column. */
const MENU_COL_WIDTH = 56

/**
 * Makes header cells stick to the top of the scroll container (the Admin Center
 * main panel) so the column headers stay in view while the body rows scroll
 * underneath. Needs an opaque background and a z-index to sit above the body.
 */
const stickyHeaderStyle = { position: 'sticky' as const, top: 0, zIndex: 1, background: '#fff' }

/**
 * Relative weights used to distribute the remaining table width across the
 * data columns (`table-layout: fixed`). Tuned so Asset types and Field key get
 * the most room, while Field type and Tag stay compact and Name no longer
 * hogs all the slack.
 */
const COLUMN_WEIGHT: Record<SortColumn, number> = {
  name: 18,
  fieldType: 12,
  assetTypes: 24,
  fieldKey: 18,
  tag: 9,
  created: 12,
  updated: 12,
  description: 22,
}

/**
 * Returns a plain percentage width giving `id` its weighted share of the data
 * columns. The data percentages always sum to 100%; paired with the fixed-px
 * menu column, `table-layout: fixed` keeps the menu compact and scales the data
 * columns proportionally to fill the rest. (Plain `%` is used rather than
 * `calc()`, which browsers ignore for column sizing under fixed layout.)
 */
const columnWidth = (id: SortColumn, layoutColumns: SortColumn[]): string => {
  const totalWeight = layoutColumns.reduce((sum, col) => sum + COLUMN_WEIGHT[col], 0)
  return `${((COLUMN_WEIGHT[id] / totalWeight) * 100).toFixed(4)}%`
}

interface FloraAssetFieldsTableProps {
  fields: AssetField[]
}

/**
 * Flora "Asset fields" table: a search field + Filters button, a field counter,
 * and the default Flora `Table`. The fixed Name column leads; toggleable columns
 * follow (their visibility is driven by the trailing "Show and hide columns"
 * Flora `Menu`); a compact trailing column hosts that menu's icon button. Built
 * entirely from Zendesk UI primitives and relies on the `Product isFlora` theme.
 */
export const FloraAssetFieldsTable = ({ fields }: FloraAssetFieldsTableProps) => {
  const [visible, setVisible] = useState<Set<ColumnId>>(() => new Set(DEFAULT_VISIBLE))
  const [isColumnsMenuOpen, setIsColumnsMenuOpen] = useState(false)
  const [column, setColumn] = useState<SortColumn | null>(null)
  const [direction, setDirection] = useState<SortDirection>('asc')

  // The trigger (kept in this wrapper) and the floating menu list. Used to keep
  // the menu open while toggling columns yet close it on an outside click.
  const triggerWrapRef = useRef<HTMLSpanElement>(null)
  const menuListRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!isColumnsMenuOpen) {
      return
    }
    const handleOutsideMouseDown = (event: Event) => {
      const target = event.target as Node
      if (triggerWrapRef.current?.contains(target) || menuListRef.current?.contains(target)) {
        return
      }
      setIsColumnsMenuOpen(false)
    }
    document.addEventListener('mousedown', handleOutsideMouseDown, true)
    return () => document.removeEventListener('mousedown', handleOutsideMouseDown, true)
  }, [isColumnsMenuOpen])

  const visibleColumns = useMemo(() => COLUMNS.filter((col) => visible.has(col.id)), [visible])

  // All columns that share the proportional width pool, in display order
  // (Name first, then the toggled-on columns). Drives the `calc()` widths.
  const layoutColumns = useMemo<SortColumn[]>(
    () => ['name', ...visibleColumns.map((col) => col.id)],
    [visibleColumns],
  )

  const sortedFields = useMemo(() => {
    if (column === null) {
      return fields
    }
    const compare =
      column === 'name'
        ? (a: AssetField, b: AssetField) => a.name.localeCompare(b.name)
        : COLUMNS.find((col) => col.id === column)!.compare
    const factor = direction === 'asc' ? 1 : -1
    return [...fields].sort((a, b) => compare(a, b) * factor)
  }, [fields, column, direction])

  const sortFor = (target: SortColumn): SortDirection | undefined =>
    column === target ? direction : undefined

  const handleSort = (target: SortColumn) => {
    if (column === target) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setColumn(target)
      setDirection('asc')
    }
  }

  const handleColumnsChange = (changes: {
    isExpanded?: boolean
    selectedItems?: ISelectedItem[]
  }) => {
    if (changes.selectedItems) {
      // A column was toggled — sync the table and keep the menu open. (Garden
      // always reports `isExpanded: false` on item click, so we override it.)
      setVisible(new Set(changes.selectedItems.map((item) => item.value as ColumnId)))
      setIsColumnsMenuOpen(true)
      return
    }
    if (changes.isExpanded !== undefined) {
      // Open/close driven by the trigger or an outside interaction (blur,
      // escape, tab) — honor it.
      setIsColumnsMenuOpen(changes.isExpanded)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 20, width: 400 }}>
        <Field style={{ flex: 1 }}>
          <Field.Label style={{ display: 'block', marginBottom: 8 }}>Search asset fields</Field.Label>
          <MediaInput start={<SearchSvg />} placeholder="Search" />
        </Field>
        <Button onMouseDown={blockInteraction} onClick={blockInteraction}>
          Filters
          <Button.EndIcon>
            <AdjustSvg />
          </Button.EndIcon>
        </Button>
      </div>

      <div style={{ color: 'var(--fg-subtle, #49545c)', fontSize: 14, lineHeight: '20px' }}>
        {fields.length} fields
      </div>

      <div style={{ width: '100%' }}>
        <Table style={{ width: '100%', tableLayout: 'fixed' }}>
          <Table.Head>
            <Table.HeaderRow>
              <Table.SortableCell
                sort={sortFor('name')}
                onClick={() => handleSort('name')}
                cellProps={{ style: { ...stickyHeaderStyle, width: columnWidth('name', layoutColumns), whiteSpace: 'nowrap' } }}
              >
                Name
              </Table.SortableCell>
              {visibleColumns.map((col) => (
                <Table.SortableCell
                  key={col.id}
                  sort={sortFor(col.id)}
                  onClick={() => handleSort(col.id)}
                  cellProps={{ style: { ...stickyHeaderStyle, width: columnWidth(col.id, layoutColumns), whiteSpace: 'nowrap' } }}
                >
                  {col.label}
                </Table.SortableCell>
              ))}
              <Table.HeaderCell
                style={{ ...stickyHeaderStyle, width: MENU_COL_WIDTH, verticalAlign: 'middle', textAlign: 'center' }}
              >
                {/* Tooltip wraps an outer span (not the icon button) so the
                    Menu keeps ownership of the trigger's ref — wrapping the
                    button directly steals that ref and collapses the popup.
                    The inner span carries `triggerWrapRef` for outside-click. */}
                <Tooltip content="Manage columns">
                  <span style={{ display: 'inline-flex', transform: 'translateY(5px)' }}>
                    <span ref={triggerWrapRef} style={{ display: 'inline-flex' }}>
                      <Menu
                        ref={menuListRef}
                        placement="bottom-end"
                        appendToNode={document.body}
                        zIndex={1000}
                        isExpanded={isColumnsMenuOpen}
                        restoreFocus={false}
                        onChange={handleColumnsChange}
                        button={(props) => (
                          <IconButton {...props} size="small" isNeutral aria-label="Manage columns">
                            <ColumnsSvg />
                          </IconButton>
                        )}
                      >
                        <ItemGroup legend="Show and hide columns" type="checkbox">
                          {COLUMNS.map((col) => (
                            <Item key={col.id} value={col.id} isSelected={visible.has(col.id)}>
                              {col.label}
                            </Item>
                          ))}
                        </ItemGroup>
                      </Menu>
                    </span>
                  </span>
                </Tooltip>
              </Table.HeaderCell>
            </Table.HeaderRow>
          </Table.Head>
          <Table.Body>
            {sortedFields.map((field) => (
              <Table.Row key={field.id}>
                <Table.Cell style={{ width: columnWidth('name', layoutColumns), verticalAlign: 'top' }}>
                  <Anchor href="#" isUnderlined={false} onClick={blockInteraction}>
                    {field.name}
                  </Anchor>
                </Table.Cell>
                {visibleColumns.map((col) => (
                  <Table.Cell
                    key={col.id}
                    style={{
                      width: columnWidth(col.id, layoutColumns),
                      verticalAlign: 'top',
                    }}
                  >
                    {col.render(field)}
                  </Table.Cell>
                ))}
                <Table.Cell style={{ width: MENU_COL_WIDTH, verticalAlign: 'top' }} />
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>
    </div>
  )
}
