<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Tables and tabular data

Tables are one of the most broken areas of web accessibility. Without proper markup, a table is a wall of disconnected text — screen reader users rely on header associations to know that a given cell means "$2.4M of Europe revenue in Q2". This guide covers table structure, headers and scope, captions, sortable columns, interactive grids, responsive patterns, the `<dl>` alternative for key-value data, and why layout tables should not exist. Screen reader users feel table defects most, though the markup serves assistive technology (AT) broadly.

This guide is the table behavior behind the component you use — what good looks like and how to audit it. When building, prefer a Zendesk UI or design system (Garden/Flora) table component when one fits (the routing table in design-system.md finds one) — it encodes the structure below. Drop to raw `<table>` markup only when none does, and follow these rules — and never approximate a table with styled `<div>`s, which in React with styled-components is the easy path and gives screen readers no rows, columns, or headers. The examples are React/TypeScript; the rules hold in any framework. Auditing runs the other way: these rules are how you tell whether a table component was used correctly or a `<div>` grid is masquerading as tabular data.

- [Simple data tables](#simple-data-tables)
- [Structural clarifications](#structural-clarifications)
- [Complex tables](#complex-tables)
- [Sortable tables](#sortable-tables)
- [Interactive data grids](#interactive-data-grids)
- [Responsive tables](#responsive-tables)
- [Pagination and empty states](#pagination-and-empty-states)
- [Key-value data is not a table](#key-value-data-is-not-a-table)
- [Layout tables](#layout-tables)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Simple data tables

```html
<table>
  <caption>Quarterly sales by region, 2025</caption>
  <thead>
    <tr>
      <th scope="col">Region</th>
      <th scope="col">Q1</th>
      <th scope="col">Q2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">North America</th>
      <td>$2.1M</td>
      <td>$2.4M</td>
    </tr>
  </tbody>
</table>
```

- `<caption>` describes the table and is its accessible name — it must be the first child after `<table>`.
- `<th>` for *every* header cell, never a `<td>` styled to look like one.
- `scope="col"` on column headers and `scope="row"` on row headers — always explicit, even with a single header row. Without `scope`, screen readers guess the associations and guess wrong on anything non-trivial.

## Structural clarifications

- `<thead>`/`<tbody>`/`<tfoot>` carry no accessibility semantics — screen readers do not use them. Keep them for code organization, styling, and fixed-header scrolling, but do not rely on them for accessibility.
- The `summary` attribute is deprecated; use `<caption>` for the name, and `aria-describedby` pointing at a paragraph outside the table for any longer description.
- Prefer `scope` on every `<th>`; reach for `headers`/`id` only when irregular header spans defeat `scope` (it is fragile and error-prone otherwise).
- Use percentage or relative widths (`width: 30%`, `min-width: 8em`), not fixed pixels, so the table does not force horizontal scrolling at larger text sizes (1.4.10 Reflow — see visual-presentation.md).
- If a table needs `colspan`/`rowspan` nested three or more levels deep, consider restructuring into simpler tables.

## Complex tables

For multi-level headers, keep `scope` where it works; where a cell relates to headers in a non-obvious way, use the `headers` attribute — each cell's `headers` lists the `id`s of every header that applies to it:

```html
<th id="chrome" scope="col">Chrome</th>
<th id="windows" scope="row">Windows</th>
<td headers="chrome windows">Pass</td>
```

## Sortable tables

```html
<th scope="col" aria-sort="ascending">
  <button>Name <span aria-hidden="true">▲</span></button>
</th>
```

- The sort control is a `<button>` *inside* the `<th>`.
- `aria-sort` on the `<th>` is `"ascending"`, `"descending"`, or `"none"`; only one column carries a direction at a time; update it on click.
- The visual arrow is `aria-hidden="true"` — `aria-sort` is the accessible indicator. Optionally also announce the change via a live region (see live-regions.md).

## Interactive data grids

When cells contain interactive controls (editable cells, inline actions, checkboxes), use the ARIA grid pattern — `role="grid"` on the `<table>`, arrow keys moving between cells, Tab moving to the next interactive element then out of the grid. Every in-cell control needs a context-bearing accessible name: "Edit Jane Smith", not "Edit" repeated across 50 rows. Use `role="grid"` *only* when cells are interactive — a plain data table must not have it.

A select-all checkbox has three states (unchecked, checked, and indeterminate via `checkbox.indeterminate = true`); announce the result of toggling it. Mark selected rows with `aria-selected="true"`, and announce selection-count changes through a live region.

## Responsive tables

- **Horizontal scroll** — wrap the table in a `<div role="region" aria-label="…" tabindex="0">` with `overflow-x: auto`, so keyboard users can scroll it.
- **Stacked cards on mobile** — each cell must keep its header visible (e.g. `td::before { content: attr(data-label); }`), the `<thead>` stays in the DOM (visually hidden), and row boundaries stay clear.
- **Priority columns** — when hiding columns on small screens, hide them with both `display: none` and `aria-hidden` together (never `aria-hidden` alone), and offer a "View details" action per row.

## Pagination and empty states

- Pagination: `aria-current="page"` on the current page button, an `aria-label` with the page number on each, native `disabled` on unavailable buttons, a live region announcing page changes ("Page 2 of 25, showing 11–20"), and focus moved to the first row or caption after a change. Link a "showing X of Y" summary via `aria-describedby`.
- Empty state: span the full width with `colspan`, give a helpful message (not just "No data"), and announce it via a live region when it results from a filter or search.

## Key-value data is not a table

CSS grid and flexbox layouts often *look* tabular but use only `<div>`/`<span>`, so screen readers linearize them into one undifferentiated line ("47 Specialized Agents 3 Platforms"). For flat label-value pairs (stat dashboards, profile fields, spec lists, pricing highlights), use a description list:

```html
<dl class="stats-grid">
  <div class="stat-item">
    <dt class="stat-label">Specialized agents</dt>
    <dd class="stat-number">47</dd>
  </div>
</dl>
```

Use CSS `order` if the value should appear above the label visually while the label stays first in the DOM. If the data has two dimensions (rows *and* columns), use a real `<table>` instead; `<dl>` is for flat key-value lists. Flag any grid/flex container of 3+ children that each pair a label with a value using only generic elements.

## Layout tables

A `<table>` used for visual layout (no `<th>`, no `<caption>`, no `scope`/`headers`, cells that make no sense read in order) is an antipattern — the correct fix is always CSS Grid or Flexbox. If legacy code cannot be reworked immediately, strip the semantics with `role="presentation"` so AT does not announce it as a table, and make sure the content still reads in a logical linear order.

## Validation checklist

1. Is `<table>` used for tabular data, not layout?
2. Does the table have a `<caption>` (or `aria-label`)?
3. Are all header cells `<th>` (not styled `<td>`), with `scope="col"`/`scope="row"` explicit?
4. For complex tables, are `headers`/`id` associations correct where `scope` cannot express them?
5. Do sortable columns use `aria-sort` (updated on sort), with the button inside the `<th>` and the visual arrow hidden?
6. Is `role="grid"` used only for interactive tables, with context-bearing labels on in-cell controls?
7. Does a select-all checkbox handle the indeterminate state, with selection changes announced?
8. Are responsive tables scrollable (`region` + `tabindex="0"`) or stacked with per-cell headers, and hidden columns hidden from AT too?
9. Does pagination expose `aria-current="page"`, announce changes, and manage focus?
10. Are empty states given a descriptive, announced message?
11. Are layout tables avoided (or marked `role="presentation"`), and is key-value data in `<dl>`/`<table>` rather than bare `<div>`/`<span>`?

## Common mistakes to catch

- Key-value data (stats, metrics, KPIs) built from `<div>`/`<span>` instead of `<dl>`.
- `<div>` grids styled to look like tables — not navigable as tables.
- `<td>` styled bold to look like a header instead of `<th scope="…">`.
- Missing `<caption>` — the table announces as just "table".
- `scope` on a `<td>` (only valid on `<th>`); `aria-sort` on every column at once.
- Sort buttons outside the `<th>`, breaking the header/button association.
- `role="grid"` on a non-interactive table.
- Responsive tables that hide columns with `display: none` but leave them exposed to AT.
- Pagination with no `aria-current="page"` — identical "1", "2", "3" to a screen reader.
- An empty table with no message — the user cannot tell loading from missing.
