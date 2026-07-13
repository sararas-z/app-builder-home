import type { MouseEvent } from 'react'
import { Table, IconButton, Tag, Tooltip } from '@zendesk-ui/react-components'
import { Icon } from '../shared/Icon'
import overflowVerticalIcon from '@zendeskgarden/svg-icons/src/16/overflow-vertical-stroke.svg?raw'
import type { AppBuilderApp } from '../../data/appBuilderData'

interface Props {
  apps: AppBuilderApp[]
}

/** Prevents click/focus interaction while leaving hover styling intact. */
const blockInteraction = (event: MouseEvent) => {
  event.preventDefault()
  event.stopPropagation()
}

export const AppBuilderTable = ({ apps }: Props) => (
  <Table
    size="medium"
    style={{
      minWidth: 500,
      borderCollapse: 'separate',
      borderSpacing: 0,
    }}
  >
    <Table.Head>
      <Table.HeaderRow>
        <Table.HeaderCell
          style={{
            padding: '8px 12px',
            fontSize: 12,
            fontWeight: 600,
            color: '#68737d',
            textTransform: 'none',
            letterSpacing: 0,
            borderBottom: '1px solid #d8dcde',
          }}
        >
          Name
        </Table.HeaderCell>
        <Table.HeaderCell
          style={{
            padding: '8px 12px',
            fontSize: 12,
            fontWeight: 600,
            color: '#68737d',
            textTransform: 'none',
            letterSpacing: 0,
            borderBottom: '1px solid #d8dcde',
          }}
        >
          Updated
        </Table.HeaderCell>
        <Table.HeaderCell
          style={{
            padding: '8px 12px',
            fontSize: 12,
            fontWeight: 600,
            color: '#68737d',
            textTransform: 'none',
            letterSpacing: 0,
            borderBottom: '1px solid #d8dcde',
          }}
        >
          App Status
        </Table.HeaderCell>
        <Table.HeaderCell
          style={{
            padding: '8px 12px',
            width: 48,
            borderBottom: '1px solid #d8dcde',
          }}
        />
      </Table.HeaderRow>
    </Table.Head>
    <Table.Body>
      {apps.map((app) => (
        <Table.Row
          key={app.id}
          style={{
            cursor: 'pointer',
          }}
          onMouseDown={blockInteraction}
          onClick={blockInteraction}
        >
          <Table.Cell
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid #d8dcde',
              verticalAlign: 'middle',
            }}
          >
            <a
              href="#"
              style={{
                color: '#1f73b7',
                textDecoration: 'none',
                fontWeight: 400,
              }}
              onMouseDown={blockInteraction}
              onClick={blockInteraction}
            >
              {app.name}
            </a>
          </Table.Cell>
          <Table.Cell
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid #d8dcde',
              color: '#2f3941',
              verticalAlign: 'middle',
            }}
          >
            {app.updated}
          </Table.Cell>
          <Table.Cell
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid #d8dcde',
              verticalAlign: 'middle',
            }}
          >
            {app.status === 'Published' ? (
              <Tag hue="green" style={{ fontWeight: 600 }}>
                {app.status}
              </Tag>
            ) : (
              <Tag style={{ fontWeight: 600 }}>
                {app.status}
              </Tag>
            )}
          </Table.Cell>
          <Table.Cell
            style={{
              padding: '8px 6px',
              borderBottom: '1px solid #d8dcde',
              textAlign: 'center',
              verticalAlign: 'middle',
            }}
          >
            <Tooltip content="More actions" placement="start">
              <IconButton
                aria-label="More actions"
                size="small"
                onMouseDown={blockInteraction}
                onClick={blockInteraction}
              >
                <Icon svg={overflowVerticalIcon} style={{ width: 16, height: 16 }} />
              </IconButton>
            </Tooltip>
          </Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table>
)
