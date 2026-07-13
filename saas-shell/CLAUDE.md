# AI Development Guide for Employee Service Prototypes

This file helps Claude Code, Cursor, and other AI agents build UIs efficiently using the correct design system components.

---

## Quick Reference for AI Agents

### When implementing Figma designs:

**Use this shorthand syntax:**
- "Use Garden Button in primary state" → Import from `@zendeskgarden/react-components`
- "Use Flora spacing tokens" → Reference `var(--spacing-*)` CSS variables
- "Check Garden docs for Table component" → Search node_modules or garden.zendesk.com

---

## Design System: Garden v10 + Flora

This prototype uses **Garden v10** components with **Flora** design tokens.

### Component Library Locations

#### Primary: Garden v10 Unified Import
```tsx
import { Button, Table, Dropdown, Menu } from '@zendeskgarden/react-components'
```

**All Garden components import from ONE place.** No need for package-specific imports like `@zendeskgarden/react-buttons`.

#### Flora Bridge Package (Early Adopter)
```tsx
import { Button, Input, Select } from '@zendesk-ui/react-components'
```

This is an **early-adopter bridge** that provides Garden v10 API + Flora tokens. Use when specifically building Flora-first experiences.

#### Navigation Shell
```tsx
import { Product, Header, Main, Nav, NavItem } from '@zendesk-ui/navigation'
```

The Zendesk product chrome (header, sidebar, main content area).

#### Icons and Assets
```tsx
import { Icon } from './components/shared/Icon'
import checkIcon from '@zendesk-ui/assets/icons/16px/check-fill.svg?raw'
import productSupport from '@zendesk-ui/assets/icons/20px/product-support.svg?raw'
```

Flora uses `@zendesk-ui/assets` for icons. Import as `?raw` and pass to the Icon wrapper component.

---

## Plain Language Component Reference

When an AI agent receives instructions like "implement this design from Figma", use these shortcuts:

### Buttons
**Plain language:** "primary button", "ghost button", "small button", "danger button"

```tsx
import { Button } from '@zendeskgarden/react-components'

// Primary button (default)
<Button isPrimary>Save changes</Button>

// Secondary (default state)
<Button>Cancel</Button>

// Danger button
<Button isDanger>Delete</Button>

// Ghost button (minimal)
<Button isBasic>Learn more</Button>

// Sizes
<Button size="small">Small</Button>
<Button>Medium (default)</Button>
<Button size="large">Large</Button>
```

**Flora tokens:** Buttons automatically use Flora colors when `isFlora` is set on the `<Product>` wrapper.

---

### Tables
**Plain language:** "data table", "sortable table", "table with actions"

```tsx
import { Table } from '@zendeskgarden/react-components'

<Table>
  <Table.Head>
    <Table.HeaderRow>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
    </Table.HeaderRow>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Asset #1234</Table.Cell>
      <Table.Cell>Active</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

**Sortable:** Use `isSortable` prop on `Table.HeaderCell`

---

### Dropdowns and Menus
**Plain language:** "dropdown menu", "select dropdown", "actions menu"

```tsx
import { Dropdown, Menu, Item, Trigger, Select, Field, Label } from '@zendeskgarden/react-components'

// Action menu (Dropdown)
<Dropdown>
  <Trigger>
    <Button>Actions</Button>
  </Trigger>
  <Menu>
    <Item value="edit">Edit</Item>
    <Item value="delete">Delete</Item>
  </Menu>
</Dropdown>

// Select dropdown (form input)
<Field>
  <Label>Status</Label>
  <Select>
    <option value="active">Active</option>
    <option value="inactive">Inactive</option>
  </Select>
</Field>
```

---

### Inputs and Forms
**Plain language:** "text input", "search input", "form field"

```tsx
import { Field, Label, Input, Hint, Message } from '@zendeskgarden/react-components'

<Field>
  <Label>Asset name</Label>
  <Hint>Enter the name of the asset</Hint>
  <Input placeholder="e.g., MacBook Pro 2023" />
</Field>

// With validation
<Field>
  <Label>Email</Label>
  <Input validation="error" />
  <Message validation="error">Email is required</Message>
</Field>
```

---

### Modals
**Plain language:** "modal", "dialog", "confirmation modal"

```tsx
import { Modal } from '@zendeskgarden/react-components'

<Modal onClose={() => {}}>
  <Modal.Header>Confirm deletion</Modal.Header>
  <Modal.Body>
    Are you sure you want to delete this asset?
  </Modal.Body>
  <Modal.Footer>
    <Modal.FooterItem>
      <Button isBasic>Cancel</Button>
    </Modal.FooterItem>
    <Modal.FooterItem>
      <Button isPrimary isDanger>Delete</Button>
    </Modal.FooterItem>
  </Modal.Footer>
</Modal>
```

---

### Notifications and Toasts
**Plain language:** "success message", "error toast", "notification"

```tsx
import { Notification, Title, Close } from '@zendeskgarden/react-components'

<Notification type="success">
  <Title>Asset saved successfully</Title>
  <Close aria-label="Close" />
</Notification>

// Types: success, warning, error, info
```

---

## Flora Design Tokens (CSS Variables)

When styling custom components, use Flora tokens instead of hardcoded values.

### Spacing
**Plain language:** "small spacing", "medium padding", "large gap"

```tsx
// Use Flora spacing scale
<div style={{
  padding: 'var(--spacing-md)',      // 16px
  gap: 'var(--spacing-sm)',          // 8px
  marginBottom: 'var(--spacing-lg)', // 24px
}}>
```

**Available tokens:**
- `--spacing-xs` (4px)
- `--spacing-sm` (8px)
- `--spacing-md` (16px)
- `--spacing-lg` (24px)
- `--spacing-xl` (32px)
- `--spacing-xxl` (40px)

---

### Colors
**Plain language:** "primary text", "secondary background", "border color"

```tsx
<div style={{
  color: 'var(--fg-default)',           // Primary text (#2f3941)
  backgroundColor: 'var(--bg-subtle)',  // Light background (#f8f9f9)
  borderColor: 'var(--border-default)', // Border (#d8dcde)
}}>
```

**Available tokens:**
- `--fg-default` - Primary text
- `--fg-subtle` - Secondary text
- `--fg-primary` - Primary brand color
- `--bg-default` - Default background (white)
- `--bg-subtle` - Light gray background
- `--border-default` - Default border color

---

### Typography
**Plain language:** "heading", "body text", "small text"

```tsx
<h1 style={{
  fontSize: 'var(--font-size-2xl)',   // 28px
  fontWeight: 'var(--font-weight-semibold)', // 600
  lineHeight: 'var(--line-height-tight)',    // 1.2
}}>
  Page Title
</h1>

<p style={{
  fontSize: 'var(--font-size-md)',    // 14px
  lineHeight: 'var(--line-height-base)', // 1.5
}}>
  Body text
</p>
```

---

## AI Agent Instructions

### When implementing from Figma:

1. **Identify the component type** from the design
   - Button → Use `Button` from Garden
   - Table → Use `Table` from Garden
   - Custom layout → Use Flora tokens for spacing/colors

2. **Check the component state**
   - "Primary button" → `<Button isPrimary>`
   - "Disabled input" → `<Input disabled>`
   - "Error state" → `validation="error"`

3. **Use tokens for custom styling**
   - Spacing → `var(--spacing-*)`
   - Colors → `var(--fg-*, --bg-*, --border-*)`
   - Typography → `var(--font-size-*, --font-weight-*)`

4. **Don't hardcode values**
   - ❌ `padding: 16px` 
   - ✅ `padding: 'var(--spacing-md)'`
   - ❌ `color: '#2f3941'`
   - ✅ `color: 'var(--fg-default)'`

5. **Import from the right package**
   - Garden components → `@zendeskgarden/react-components`
   - Navigation shell → `@zendesk-ui/navigation`
   - Icons → `@zendesk-ui/assets`

---

## Example: Building a Figma Design

**Figma link:** `@https://figma.com/file/xxx?node-id=123`

**AI prompt:**
```
Implement this design from Figma.
Use Garden components where possible.
Use Flora tokens for spacing and colors.
```

**Expected AI output:**
```tsx
import { Button, Table, Dropdown, Menu, Item, Trigger } from '@zendeskgarden/react-components'

export function AssetList() {
  return (
    <div style={{ padding: 'var(--spacing-lg)' }}>
      <h1 style={{
        fontSize: 'var(--font-size-2xl)',
        fontWeight: 'var(--font-weight-semibold)',
        marginBottom: 'var(--spacing-md)',
        color: 'var(--fg-default)',
      }}>
        Assets
      </h1>
      
      <Table>
        <Table.Head>
          <Table.HeaderRow>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Status</Table.HeaderCell>
            <Table.HeaderCell>Actions</Table.HeaderCell>
          </Table.HeaderRow>
        </Table.Head>
        <Table.Body>
          {assets.map(asset => (
            <Table.Row key={asset.id}>
              <Table.Cell>{asset.name}</Table.Cell>
              <Table.Cell>{asset.status}</Table.Cell>
              <Table.Cell>
                <Dropdown>
                  <Trigger>
                    <Button size="small" isBasic>Actions</Button>
                  </Trigger>
                  <Menu>
                    <Item value="edit">Edit</Item>
                    <Item value="delete">Delete</Item>
                  </Menu>
                </Dropdown>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  )
}
```

---

## Common Patterns

### Page Layout
```tsx
<Main id="main-content">
  <div style={{
    maxWidth: 1200,
    padding: 'var(--spacing-lg) var(--spacing-xxl)',
  }}>
    <h1 style={{
      fontSize: 'var(--font-size-2xl)',
      fontWeight: 'var(--font-weight-semibold)',
      marginBottom: 'var(--spacing-sm)',
    }}>
      Page Title
    </h1>
    
    <p style={{
      color: 'var(--fg-subtle)',
      marginBottom: 'var(--spacing-lg)',
    }}>
      Page description
    </p>
    
    {/* Page content */}
  </div>
</Main>
```

### Form Layout
```tsx
<form style={{
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-lg)',
  maxWidth: 600,
}}>
  <Field>
    <Label>Field label</Label>
    <Input />
  </Field>
  
  <div style={{
    display: 'flex',
    gap: 'var(--spacing-sm)',
    justifyContent: 'flex-end',
  }}>
    <Button isBasic>Cancel</Button>
    <Button isPrimary>Save</Button>
  </div>
</form>
```

---

## Documentation Links

- **Garden v10 Components:** https://garden.zendesk.com/
- **Flora Design Tokens:** Check `node_modules/@zendesk-ui/react-components/dist/tokens.css`
- **Navigation API:** Check `node_modules/@zendesk-ui/navigation/README.md`

---

## Questions for AI Agents

### "Which package do I import X from?"

- **Garden component** (Button, Table, etc.) → `@zendeskgarden/react-components`
- **Navigation** (Product, Header, Main) → `@zendesk-ui/navigation`
- **Icons** → `@zendesk-ui/assets/icons/[size]/[name].svg?raw`

### "What's the prop for making a button primary?"

Use `isPrimary` prop: `<Button isPrimary>Save</Button>`

### "How do I add spacing between elements?"

Use Flora tokens: `gap: 'var(--spacing-md)'` or `marginBottom: 'var(--spacing-lg)'`

### "What color should I use for text?"

- Primary text: `var(--fg-default)`
- Secondary text: `var(--fg-subtle)`
- Link/interactive: `var(--fg-primary)`

---

## Template-Specific Notes

### Product Switching
The template supports Admin Center and Support views. See `src/App.tsx` for the routing logic.

### Data Models
Sample data lives in `src/data/`. Replace with your own data models.

### Shared Components
DO NOT modify components in `src/components/shared/` (Header, Sidebar, Icon, etc.). These mirror production Zendesk chrome.

### Custom Components
Add your content components to `src/components/content/`.

---

**Last Updated:** 2026-07-06  
**For Questions:** See TEMPLATE_GUIDE.md or #employee-service-design in Slack
