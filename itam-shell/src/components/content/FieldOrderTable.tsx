import { useMemo, useState } from 'react'
import { Anchor, Table } from '@zendesk-ui/react-components'
import type { FieldGroup } from '../../data/fieldGroups'

type SortColumn = 'name' | 'lastSaved'
type SortDirection = 'asc' | 'desc'

interface FieldOrderTableProps {
  fieldGroups: FieldGroup[]
  onSelect?: (group: FieldGroup) => void
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

const formatLastSaved = (date: Date) =>
  `${dateFormatter.format(date)}, ${timeFormatter.format(date)}`

/**
 * Sortable list of field groups. The "Name" and "Last saved" columns are
 * sortable; clicking a header toggles between ascending and descending order.
 */
export const FieldOrderTable = ({ fieldGroups, onSelect }: FieldOrderTableProps) => {
  const [column, setColumn] = useState<SortColumn | null>(null)
  const [direction, setDirection] = useState<SortDirection>('asc')

  const sortedGroups = useMemo(() => {
    if (column === null) {
      return fieldGroups
    }
    const factor = direction === 'asc' ? 1 : -1
    return [...fieldGroups].sort((a, b) => {
      const comparison =
        column === 'name'
          ? a.name.localeCompare(b.name)
          : a.lastSaved.getTime() - b.lastSaved.getTime()
      return comparison * factor
    })
  }, [fieldGroups, column, direction])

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

  return (
    <Table>
      <Table.Head>
        <Table.HeaderRow>
          <Table.SortableCell
            sort={sortFor('name')}
            onClick={() => handleSort('name')}
          >
            Name
          </Table.SortableCell>
          <Table.HeaderCell>Fields</Table.HeaderCell>
          <Table.SortableCell
            sort={sortFor('lastSaved')}
            onClick={() => handleSort('lastSaved')}
          >
            Last saved
          </Table.SortableCell>
        </Table.HeaderRow>
      </Table.Head>
      <Table.Body>
        {sortedGroups.map((group) => (
          <Table.Row key={group.id}>
            <Table.Cell>
              <Anchor
                href="#"
                onClick={(event) => {
                  event.preventDefault()
                  onSelect?.(group)
                }}
              >
                {group.name}
              </Anchor>
            </Table.Cell>
            <Table.Cell>{group.fieldCount}</Table.Cell>
            <Table.Cell>{formatLastSaved(group.lastSaved)}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}
