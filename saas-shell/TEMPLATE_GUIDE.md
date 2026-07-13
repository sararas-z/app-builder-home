# SaaS Management Shell Template - Usage Guide

Complete guide to using the SaaS Management template for prototyping SaaS application inventory and access experiences.

## Architecture Overview

Your template uses the Zendesk Product chrome structure from `@zendesk-ui/navigation`:

```tsx
<Product locale="en-US" isFlora products={products}>
  <AppHeader />                                    {/* Top bar - DON'T CHANGE */}
  <Sidebar currentSubnav={...} onSelectSubnav={...} />  {/* Left nav - DON'T CHANGE */}
  <Main>                                           {/* ← YOUR CONTENT GOES HERE */}
    {/* This is the main content area (white box) */}
  </Main>
</Product>
```

This structure is used in production Zendesk Admin Center. This template is
Admin-Center only — it does not include a Support surface.

## The Main Content Area

**What is `<Main>`?**

`<Main>` is the primary content container component from `@zendesk-ui/navigation`. It represents:
- The white content area in the center of the page
- Where all page content lives (breadcrumbs, headings, tables, forms)
- The scrollable region (header and sidebar remain fixed)
- The responsive container that adapts to viewport size

**In production Zendesk:**
- Admin Center uses `<Main>` for all content areas

### What to Change

**✅ Modify:**
- Everything inside `<Main>` in `src/App.tsx`. This shell renders one of two
  views based on the active subnav item:
  ```tsx
  <Main id="main-content">
    {currentView === 'overview' ? <Overview /> : <FieldOrder />}
  </Main>
  ```
- Page components in `src/pages/` (`Overview.tsx`, `FieldOrder.tsx`)
- Content components in `src/components/content/`
- Data models in `src/data/`

**❌ Don't Touch:**
- `<AppHeader />` - Top navigation bar
- `<Sidebar />` - Left navigation rail
- `<Product>` wrapper - Overall shell
- Components in `src/components/shared/`

## Design System Guidelines

### Content Area Layout

```tsx
<Main id="main-content">
  <div style={{
    maxWidth: 1200,              // Container width
    padding: '20px 40px',        // Top/bottom + left/right padding
    color: '#2f3941',            // Primary text color
  }}>
    {/* Your content */}
  </div>
</Main>
```

**Key measurements:**
- **Max width:** 1200px (keeps content readable)
- **Padding:** 20px top/bottom, 40px left/right
- **Background:** White (inherited from `<Main>`)

### Typography

#### Page Title (h1)
```tsx
<h1 style={{
  margin: '0 0 8px',            // 0 top (no extra margin), 8px bottom
  fontSize: 28,
  fontWeight: 600,
  lineHeight: 1.2,
  color: '#2f3941',
}}>
  Applications overview
</h1>
```

#### Section Heading (h2)
```tsx
<h2 style={{
  margin: '24px 0 12px',
  fontSize: 20,
  fontWeight: 600,
  lineHeight: 1.4,
  color: '#2f3941',
}}>
  Configuration
</h2>
```

#### Body Text
```tsx
<p style={{
  margin: 0,
  fontSize: 14,
  color: '#68737d',             // Secondary text color
  lineHeight: 1.5,
}}>
  Centralize your SaaS and AI application inventory and manage access.
</p>
```

#### Links
```tsx
import { Anchor } from '@zendesk-ui/react-components'

<Anchor
  href="#"
  isExternal
  style={{
    display: 'inline-flex',
    alignItems: 'center',
    margin: '8px 0 24px',
    fontSize: 14,
    fontWeight: 500,
  }}
>
  Learn about managed applications
</Anchor>
```

### Spacing

| Element | Top Spacing | Bottom Spacing | Use Case |
|---------|-------------|----------------|----------|
| Container | 20px | - | Top padding of Main content area |
| Page title (h1) | 0 | 8px | First heading on page (no extra top margin) |
| Description text | 0 | 0 | Right after title |
| Header to content | 32px | - | Between header section and main content |
| Section gap | - | 24px | Between major sections |
| Component gap | - | 16px | Between related components |
| Tight elements | - | 8px | Label → Input |

**Visual hierarchy:**
```
[Container starts: 20px from top, 40px from sides]
Page Title (h1)
  ↓ (8px)
Description (p)
  ↓ (32px) ← Header to content separation
Main Content Section
```

### Colors

| Usage | Color | Hex | When to Use |
|-------|-------|-----|-------------|
| Primary text | Grey 800 | `#2f3941` | Headings, body text |
| Secondary text | Grey 600 | `#68737d` | Descriptions, captions |
| Disabled text | Grey 400 | `#a8b5c0` | Inactive elements |
| Links | Blue 600 | `#1f73b7` | Interactive text |
| Link hover | Blue 700 | `#144a75` | Link hover state |

## Navigation

This template lives entirely in Admin Center. The **product tray** in the
header is illustrative (hoverable but non-navigating), and navigation happens
through the left **Applications** subnav.

### Product tray

The product tray rows in `src/products.tsx` are for visual context only — the
shell swallows their clicks so hover styling works without navigating.

### Subnav-driven views

The **Applications** subnav (in `src/components/shared/Sidebar.tsx`) has two
items — **Overview** and **Managed applications**. `App.tsx` keeps the active
item in state and renders the matching page in place:

```tsx
function App() {
  const [currentView, setCurrentView] = useState('managed-applications')

  return (
    <Product locale="en-US" isFlora products={products}>
      <AppHeader />
      <Sidebar currentSubnav={currentView} onSelectSubnav={setCurrentView} />
      <Main id="main-content">
        {currentView === 'overview' ? <Overview /> : <FieldOrder />}
      </Main>
    </Product>
  )
}
```

To add a view: add a subnav item in `Sidebar.tsx`, create a page in
`src/pages/`, and branch on `currentView` in `App.tsx`.

## Component Patterns

### Breadcrumbs

```tsx
import { Breadcrumbs } from '../components/Breadcrumbs'

const CRUMBS = [
  { label: 'Applications' },
  { label: 'Managed applications' },  // Current page
]

<Breadcrumbs items={CRUMBS} />
```

### Tables

Use Garden's `<Table>` component for data display:

```tsx
import { Table } from '@zendesk-ui/react-components'

<Table>
  <Table.Head>
    <Table.HeaderRow>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
    </Table.HeaderRow>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Slack</Table.Cell>
      <Table.Cell>In sync</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Forms

```tsx
import { Field, Label, Input } from '@zendesk-ui/react-components'

<Field>
  <Label>Application name</Label>
  <Input placeholder="Enter application name" />
</Field>
```

## Flora Updates

### Checking for Updates

```bash
npm outdated
```

> For a handoff-grade check, run the `/match-repo` + `/repo-check` skills — they compare the prototype
> against the real target repo's actual Flora/Garden versions.

### Applying Updates

```bash
# Safe updates (minor/patch)
npm update
npm install

# Major version upgrades
npm install @zendesk-ui/navigation@latest
```

See [Flora Updates Guide](../../shared/FLORA_UPDATES.md) for detailed instructions.

## Design Tokens Reference

Comprehensive token documentation:

- **[Spacing](../../shared/design-tokens/spacing.md)** - Margins, padding, gaps
- **[Typography](../../shared/design-tokens/typography.md)** - Font sizes, weights, line heights

## Best Practices

### ✅ Do

- Use semantic HTML (`<h1>`, `<h2>`, `<p>`, etc.)
- Maintain consistent spacing between elements
- Use Garden/Flora components when available
- Keep navigation shell components unchanged
- Document custom components
- Test in different viewport sizes

### ❌ Don't

- Modify `src/components/shared/` files
- Skip heading levels (h1 → h3)
- Use arbitrary spacing values (use design tokens)
- Override global styles in `src/index.css`
- Hardcode colors (use defined palette)
- Use text smaller than 12px

## Troubleshooting

### Content Doesn't Display

Check that your page component is imported and rendered in `<Main>`:

```tsx
// src/App.tsx
import { FieldOrder } from './pages/FieldOrder'

<Main id="main-content">
  <FieldOrder />  {/* ← Make sure this is here */}
</Main>
```

### Spacing Looks Wrong

Verify you're using the correct padding on the main container:

```tsx
<div style={{ padding: '32px 40px' }}>  {/* Not '32px 32px' */}
```

### Components Not Styling

Ensure Flora is enabled:

```tsx
<Product locale="en-US" isFlora products={PRODUCTS}>  {/* ← isFlora */}
```

### Navigation Doesn't Work

The sidebar and header are interactive but may not navigate in a prototype. This is expected - focus on content design, not navigation behavior.

## Examples

### Basic Page Structure

```tsx
export const MyPage = () => (
  <div style={{
    maxWidth: 1200,
    padding: '32px 40px',
    color: '#2f3941',
  }}>
    <Breadcrumbs items={[
      { label: 'Applications' },
      { label: 'My Page' },
    ]} />

    <h1 style={{
      margin: '20px 0 8px',
      fontSize: 28,
      fontWeight: 600,
      lineHeight: 1.2,
    }}>
      My Page Title
    </h1>

    <p style={{ margin: 0, fontSize: 14, color: '#68737d' }}>
      Page description goes here.
    </p>

    <div style={{ marginTop: 24 }}>
      {/* Main content */}
    </div>
  </div>
)
```

## Developer Handoff

When transitioning your prototype to production (Admin Center Framework):

### What Stays the Same ✅

- **Flora components** - Same `@zendesk-ui/*` and Garden packages
- **Spacing & layout** - Your 20px/40px padding, typography, colors
- **Component code** - Tables, forms, buttons work as-is
- **Visual design** - Matches production exactly

### What Changes 🔄

**1. Wrapper Component**

Your prototype:
```tsx
// src/App.tsx
<Main id="main-content">
  <FieldOrder />  {/* Your page */}
</Main>
```

Production (Admin Center):
```tsx
// In ACF module
import { PageContent } from '@zendesk/admin-center-framework-components'

<PageContent>
  <FieldOrder />  {/* Same component! */}
</PageContent>
```

**2. Routing**

Your prototype uses simple state switching. Production uses React Router within the ACF module.

**3. Chrome (Header/Sidebar)**

Your prototype includes full chrome. Production inherits it from Admin Center - just provide page content.

### Migration Steps

1. **Extract your page component** from `src/pages/`
2. **Copy into ACF module** (e.g., `admin_center_framework_saas_management`)
3. **Wrap in `<PageContent>`** as shown above
4. **Set up routing** in the ACF module's router config
5. **Test** - components should work identically

### Code Compatibility

| Your Template | Production Equivalent | Compatible? |
|---------------|----------------------|-------------|
| `@zendesk-ui/react-components` | Same package | ✅ 100% |
| `@zendeskgarden/react-components` | Same package | ✅ 100% |
| Spacing (20px/40px) | ACF's PageContent styling | ✅ Matches |
| Typography | Same tokens | ✅ Matches |
| `<Main>` wrapper | `<PageContent>` wrapper | ⚠️ Swap only |

### Tips for Developers

- **Don't rewrite** - Your prototype components are production-ready
- **Just re-wrap** - Change the outer container, keep the content
- **Test spacing** - Should match exactly (ACF applies same rules)
- **Consult ACF docs** - For routing, data fetching, auth patterns

---

## Resources

- [Flora Updates Guide](../../shared/FLORA_UPDATES.md)
- [Design Tokens](../../shared/design-tokens/)
- [ACF Documentation](https://github.com/zendesk/admin_center_framework_packages)
- [Garden Documentation](https://garden.zendesk.com)
- [Zendesk UI Navigation](https://www.npmjs.com/package/@zendesk-ui/navigation)

## Questions?

- Check [template README](./README.md)
- Review [VERSIONING.md](./VERSIONING.md)
- Search [repository issues](../../../../issues)
- Create a [new issue](../../../../issues/new)
