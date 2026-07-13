<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Design system: version detection, pattern routing, references

Shared reference for the Garden/Flora design system, used across the accessibility task
skills. Zendesk's design system is Garden/Flora; default to its latest version (v10,
"Flora") unless the codebase pins an older one. The version scheme below is Garden/Flora's;
Flora is v10.

## Design system pattern routing table

For implementation guidance on a specific design system (Garden/Flora) pattern, match the
request against Synonyms, validate against the When to use and When NOT to use columns,
then load the example file from `patterns/`. Auto-detect the design system version
yourself (see below) instead of asking — many recommendations are version-gated. If
nothing matches, fall back to the relevant fundamentals guide and semantic HTML.

| Pattern                       | Synonyms                                                                                                  | When to use                                                                                                              | When NOT to use                                                                                                  | Example file                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Breadcrumbs                   | breadcrumb navigation, breadcrumb trail, hierarchical navigation, ancestor navigation, `<Breadcrumb>`     | The `<Breadcrumb>` component; showing location in nested navigation; breadcrumb trails                                  | Pagination controls (see pagination)                                                                             | `patterns/breadcrumbs-navigation.md` |
| Cards and Tiles               | card/tile UI, card/tile layout, dashboard cards, selectable/clickable tiles, card grid, Tiles component   | Semantic structure for card/tile UI: collections (list), navigable sections (regions), or selections (the Tiles component) | When the Pane component (resizable areas/panes/windows) is called for                                         | `patterns/cards-and-tiles.md`        |
| Deleted Text                  | removed text, removed/deleted data, strikethrough                                                         | Version control UI, change tracking, document revisions                                                                 | N/A                                                                                                              | `patterns/deleted-text.md`           |
| Headings                      | heading structure/hierarchy, h1–h6, heading levels/order, page structure, document outline               | Page heading structure, semantic HTML structure, document outline                                                       | N/A                                                                                                              | `patterns/headings.md`               |
| Icon Button                   | icon-only button                                                                                          | Actions (delete, edit, close), toggles, compact UI                                                                      | Navigation (use `<Anchor>` instead)                                                                              | `patterns/icon-buttons.md`           |
| Inserted Text                 | added text, added/inserted data, underlined text                                                          | Version control UI, change tracking, document revisions                                                                 | N/A                                                                                                              | `patterns/inserted-text.md`          |
| Live Regions                  | aria-live, dynamic content, announcements, real-time updates, live region                                 | AT announcements for dynamic content                                                                                    | Interactive content (use a modal/`alertdialog`); rich content with buttons/headings; state changes (use `aria-expanded`/`aria-pressed`); SPA route changes (move focus to `<h1>`); critical errors needing action (manage focus). See live-regions.md. | `patterns/live-regions.md`           |
| Loading Statuses and Symbols  | loading indicators, spinner, skeleton, dots loader, inline loader, loading state, aria-busy               | Spinner, Skeleton, Dots, and Inline loaders; any loading state needing an AT announcement                               | N/A                                                                                                              | `patterns/loading-statuses.md`       |
| Masked Data                   | redacted text/data, blacked out, hidden sensitive information                                             | Sensitive data display, privacy protection                                                                              | N/A                                                                                                              | `patterns/masked-data.md`            |
| Menu Button Navigation        | dropdown navigation, kebab menu with links, Menu Button with links, user/account menu, overflow menu      | Menu Button pattern with navigation links; kebab/user/account menus containing page links; compact nav via a button     | Form actions/commands (use the standard Menu pattern); primary navigation (use `<nav>` with direct links)        | `patterns/menu-navigation.md`        |
| Pagination                    | pagination/page navigation, cursor/offset pagination, table pagination, next/previous, load more          | The `<OffsetPagination>` and `<CursorPagination>` components; dividing large data sets into pages; "Load more"; infinite-scroll alternatives | Breadcrumb navigation (see breadcrumbs)                                               | `patterns/pagination-navigation.md`  |
| Tabs Navigation               | visual tabs that navigate, tabs that route to pages, navigation styled as tabs, tab-like navigation       | Visual tabs that navigate to different pages/routes; navigation links styled as tabs                                    | Switching content panels within a page (use the Tabs component); partitioning a dataset (see pagination)         | `patterns/tabs-navigation.md`        |
| User Statuses and Icons       | presence/availability status, online/offline/away, avatar status, status indicator, agent status         | Avatar `status` prop; StatusIndicator; any UI showing user availability or presence                                     | N/A                                                                                                              | `patterns/user-statuses.md`          |
| Validation Statuses and Icons | validation/status icons, success/error/warning/info icon, validation states/messages, `Field.Message`, `validationLabel`, alert/notification types | `Field.Message` (success/warning/error) missing `validationLabel`; Notification/Alert/GlobalAlert missing the status word in message text; custom validation icons needing labels | N/A                                                                            | `patterns/validation-statuses.md`    |
| Visually Hidden Text          | screen reader-only, invisible, sr-only                                                                    | Key/value pairs without visible labels, chat speaker identity, visual-only relationships                                | N/A                                                                                                              | `patterns/visually-hidden-text.md`   |

## Design-system version guidance

You reach this file once the presence/family gate in foundations.md ("Design
system first") has found a design system in play — that gate (read `package.json` for
`@zendesk-ui/*` = Flora/v10 vs `@zendeskgarden/*` = Garden v8/v9 vs neither) is where you
learn *whether* one exists and *which*; this section is the version-resolution detail on top
of it. If the gate found no design system, you generally won't need this file — judge against
semantic HTML and the fundamentals instead — unless the task is to *introduce* a design
system, in which case this is your reference for what to reach for.

Resolve the exact version; never ask the user for it. Many recommendations are version-gated
(e.g. `<Tooltip isLabel>` needs ≥ v9.13.0; below that, label the trigger another way):

1. For a `@zendeskgarden/*` project, the resolved range in `package.json`/the lockfile (strip a leading `^`/`~`) is the working version. For a `@zendesk-ui/*` project, treat it as Flora (v10).
2. If a design system package is present but no version resolves, assume the latest and state that assumption in your output (headless-safe — no prompt, no blocking).
3. When a detected version gates an API, say so and give the version-appropriate recommendation (and, where relevant, note that upgrading unlocks the better pattern).

- **Minimum recommended: v8.68.0.** It carries the focus-indicator fixes for WCAG 2.4.7 Focus Visible, plus `validationLabel` on `Field.Message` (added v8.54.0, improved v9.0.0) and `statusLabel` on Avatar (added v8.55.0).
- **Below v8.68.0:** strongly encourage upgrading rather than working around missing features — older versions miss multiple critical a11y fixes at once, not just one prop.

## Design system references

Look these up as needed for a specific component, prop, or version — jump to the relevant page; you don't read them end to end.

- **Flora (Garden v10) website**: <https://zeroheight.com/85fde4a1f/p/231ad6-introduction>
- **Garden v9 website**: <https://garden.zendesk.com>
- **Garden v8 website**: <https://zendeskgarden-v8.netlify.app/>
- **Flora react-components**: <https://github.com/zendesk/ui/tree/main/packages/alpha/ReactComponents>
- **Garden react-components**: <https://github.com/zendeskgarden/react-components> · [Storybook](https://zendeskgarden.github.io/react-components/)
- **Garden react-containers**: <https://github.com/zendeskgarden/react-containers> · [Storybook](https://zendeskgarden.github.io/react-containers/)
