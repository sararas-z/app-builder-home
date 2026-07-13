export interface FieldGroup {
  id: string
  name: string
  fieldCount: number
  lastSaved: Date
}

export const fieldGroups: FieldGroup[] = [
  {
    id: '1',
    name: 'Standard fields',
    fieldCount: 16,
    lastSaved: new Date('2026-06-23T21:20:00'),
  },
  {
    id: '2',
    name: 'Asset type fields',
    fieldCount: 19,
    lastSaved: new Date('2025-05-12T08:40:00'),
  },
]
