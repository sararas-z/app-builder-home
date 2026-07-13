<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Keyboard operability and focus management

If something cannot be reached, operated, or escaped with the keyboard alone, it does not work. Many people operate software entirely by keyboard — using assistive technology (AT) such as switch controls, voice control, or a screen reader, or simply by preference. This guide owns the general focus model: tab order, focus movement on dynamic change, intentional and accidental traps, skip links, arrow-key patterns, and shortcuts. Dialog-specific focus (trap, landing, return) lives in modals.md.

This guide is the keyboard behavior behind the components you use — what good looks like and how to audit it. When building, reach for a Zendesk UI or design system component or container first (the routing table in design-system.md finds one): a component gives you the focus and arrow-key model already wired, and a container (`useModal`, `useAccordion`, `FocusJail`) supplies the behavior for your own markup. What follows is also the baseline for when you build it yourself at rungs 4–5 — and in Zendesk's React and styled-components stack, a styled `<div>` is not focusable or operable until you make it so, so the keyboard wiring below is added by hand. The examples are React/TypeScript; the rules are the same in any framework.

- [Tab order](#tab-order)
- [Two kinds of focusable: sequential vs. programmatic](#two-kinds-of-focusable-sequential-vs-programmatic)
- [Focus management on dynamic change](#focus-management-on-dynamic-change)
- [Keyboard traps](#keyboard-traps)
- [Skip links](#skip-links)
- [Arrow-key patterns in composite widgets](#arrow-key-patterns-in-composite-widgets)
- [Disabled-element focus conventions](#disabled-element-focus-conventions)
- [The `inert` attribute](#the-inert-attribute)
- [Keyboard shortcut conflicts](#keyboard-shortcut-conflicts)
- [Scroll containers](#scroll-containers)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Tab order

- DOM order determines tab order. Keep the visual order and the DOM order in step.
- Never use a `tabindex` greater than 0 — positive values break natural flow and create unpredictable navigation.
- `tabindex="0"` puts a non-interactive element into the tab order (use sparingly, and only with a role and keyboard handlers).
- `tabindex="-1"` makes an element programmatically focusable but keeps it out of the tab order — the tool for moving focus deliberately.

When auditing tab order, trace it through the surface: start at the skip link, Tab through every interactive element, and confirm the order matches the visual layout, nothing is skipped, and nothing unexpected receives focus. Useful greps: `tabindex="[1-9]` (positive tabindex, almost always wrong) and `outline:\s*(none|0)` (focus indicator possibly removed — see visual-presentation.md).

## Two kinds of focusable: sequential vs. programmatic

"Focusable" means two different things, and conflating them produces false findings:

- **Sequentially focusable** — reachable with Tab (links with `href`, `<button>`, `<input>`, `<select>`, `<textarea>`; or any element given `tabindex="0"`).
- **Programmatically focusable** — reachable by `element.focus()` or a fragment (`#id`) but *not* by Tab. This is what `tabindex="-1"` does: it keeps the element out of the tab sequence while letting script move focus to it. (While programmatically focused, the element acts as if it had `tabindex="0"`, so Tab continues to the next element normally.)

**`tabindex="-1"` is a tool, not a defect — do not flag it on its own.** It is the correct mechanism whenever focus must land somewhere that should not be a Tab stop: the *destination* of a route change or skip link — the parent element or heading that script focuses, not the skip link itself, which is a normal Tab stop ([dynamic change](#focus-management-on-dynamic-change), [skip links](#skip-links)); the inactive items in a [roving tabindex](#roving-tabindex) group; and standalone controls disabled via `aria-disabled` ([disabled conventions](#disabled-element-focus-conventions)). It is a finding only when it is the *wrong* tool — e.g. pulling a real button or link that users need to Tab to out of the sequence. Note also that screen readers can still reach these elements in browse mode, so they are not hidden from AT.

## Focus management on dynamic change

When the content under focus changes, focus has to go somewhere sensible — never vanish to `<body>`.

- **Route changes (single-page apps).** On navigation, move focus to the new page's content — typically the `<h1>` or main region, given `tabindex="-1"` so it can take programmatic focus. The page heading is then announced; focus never lingers on the link that was clicked.

```javascript
const heading = document.querySelector('h1');
heading.setAttribute('tabindex', '-1');
heading.focus();
```

- **Content the user revealed.** If the user triggered new content, move focus into it (or announce it via a live region — see live-regions.md). If it appeared on its own, announce it with `aria-live` and do *not* steal focus. Toasts use a polite live region and never take focus.
- **Deletion and removal.** When an item is removed from a list, send focus to the next item (or the previous one if it was last; the container or a heading if the list is now empty). React especially: when a conditionally-rendered block unmounts, the element holding focus disappears — decide where focus lands before the removal.

This is the runtime side of the concern-coverage list's "Dynamic content & focus" row; the source sweep finds `&&`/ternary rendering and `isOpen`/`show`/`expanded` toggles, and this is what to verify about each.

## Keyboard traps

A keyboard trap is content you can Tab *into* but not *out of*. Some traps are bugs; one is intentional.

- **Bad traps to prevent** — custom widgets that capture Tab with no Escape, embedded content (iframes, video players) that swallow the keyboard, infinite-scroll regions where Tab never reaches what follows.
- **The one good trap** — a modal dialog, where Tab and Shift+Tab cycle only within the dialog while it is open. `<dialog>` opened with `showModal()` handles this natively; design system containers (`useModal`, `FocusJail`) handle it for custom markup. The full dialog focus model — trap, landing, and return — lives in modals.md.

## Skip links

A skip link lets a keyboard user jump past repeated navigation straight to the main content. Provide one on pages with significant header navigation.

```html
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header><nav>...</nav></header>
  <main id="main-content" tabindex="-1">...</main>
</body>
```

- It is the first focusable element on the page.
- It is visually hidden until focused, then visible (commonly via a `:focus` style that moves it on-screen).
- It targets `<main>` (with `tabindex="-1"` so the target can receive focus).
- It must actually work — test by pressing Tab on load.

## Arrow-key patterns in composite widgets

A composite widget groups several controls behind a single tab stop; arrow keys move *within* it, and Tab moves *out* of it. Per the W3C APG:

| Widget | Arrow behavior |
| --- | --- |
| Tabs | Left/Right between tabs |
| Menu | Up/Down between items |
| Combobox | Up/Down through options |
| Radio group | Up/Down or Left/Right changes selection |
| Tree | Up/Down moves, Left collapses, Right expands |
| Grid / table | All four arrows move between cells |
| Toolbar | Left/Right between tools |
| Listbox | Up/Down between options |

For all of them: arrow keys move between items, Tab moves focus out to the next component (never cycling inside), and Home/End jump to the first/last item.

### Roving tabindex

The standard technique: exactly one item in the group has `tabindex="0"` (in the tab order), every other has `tabindex="-1"`. Arrow keys swap those values and call `focus()`.

```javascript
function moveFocus(current, next) {
  current.setAttribute('tabindex', '-1');
  next.setAttribute('tabindex', '0');
  next.focus(); // browser scrolls it into view
}
```

Tab enters the widget on whichever item holds `tabindex="0"`, and the last-focused item keeps it so returning via Shift+Tab lands in the same place.

### `aria-activedescendant`

An alternative where DOM focus stays on a container and a visual marker tracks the "active" descendant — useful when the container must keep focus (a combobox input being typed into, an editable grid). The container has `aria-activedescendant` set to the `id` of the active item, points to its popup with `aria-controls`, and styles the active item with a class (since `:focus` does not apply without real DOM focus). Clear it (`""`) when nothing is highlighted.

| Pattern | Use when |
| --- | --- |
| Roving tabindex | Each item can take true DOM focus (tabs, menu, toolbar, radio group, tree). |
| `aria-activedescendant` | The container must keep focus for typing (combobox, editable grid). |

Prefer a design system container (rung 3 of the ladder) over hand-wiring either pattern.

## Disabled-element focus conventions

Whether a disabled control stays focusable depends on context (per the APG):

- **Standalone controls** (a button, link, or input not inside a composite widget) leave the tab order when disabled — use the native `disabled` attribute, or `tabindex="-1"` with `aria-disabled="true"`.
- **Items inside a composite widget** (listbox options, menu items, tabs, tree items, toolbar buttons) stay focusable when disabled, so arrow-key navigation is not broken and the user learns the option exists. Mark them `aria-disabled="true"`, not `disabled`.

```html
<li role="menuitem" aria-disabled="true">Paste</li>
```

## The `inert` attribute

`inert` makes an entire subtree non-interactive and invisible to AT — the native replacement for hanging `aria-hidden="true"` and `tabindex="-1"` on many elements at once. Apply it to the page content behind an open overlay, and remove it when the overlay closes.

```html
<div id="page-content" inert>
  <header>...</header>
  <main>...</main>
</div>
<dialog open>...</dialog>
```

Supported in modern browsers; prefer it over manual `aria-hidden` toggling on background content. (For dialogs, `aria-modal="true"` on the `<dialog>` already conveys background inertness to AT — see modals.md; `inert` adds stronger interaction blocking.)

## Keyboard shortcut conflicts

Custom shortcuts must not clobber the operating system, AT, or browser:

- **Operating system** — modifier + Tab/Enter/Space/Escape, Meta + key, Alt + function keys.
- **Assistive technology** — CapsLock/Insert/ScrollLock + any key, and every single key while a screen reader is in browse mode (H, K, T, and so on).
- **Browser** — Ctrl+L, Ctrl+T, Ctrl+W, F5, F6, F11.

Single-key shortcuts (Gmail's "j/k") must be remappable or disablable per WCAG 2.1.4 Character Key Shortcuts. Prefer Ctrl+Shift or an app-specific modifier for custom shortcuts, and always document them somewhere discoverable.

## Scroll containers

A scrollable region that is not natively focusable (a `<div>` with `overflow: auto`) needs `tabindex="0"` so keyboard users can scroll it with the arrow keys; without it they cannot scroll it at all. Add `role="region"` and an `aria-label` only if the region is a significant navigable destination — otherwise `tabindex="0"` alone is enough.

## Validation checklist

1. Can every interactive element be reached with Tab?
2. Can every interactive element be activated with Enter or Space?
3. Does tab order match the visual layout?
4. Are there no positive `tabindex` values?
5. For each `tabindex="-1"`, is the element one meant for programmatic focus only, and not a control (button, link, input) the user needs to reach by Tab?
6. Is focus managed on route changes?
7. Is focus managed when content is added or removed?
8. Are there no unintended keyboard traps (the only trap being an open modal)?
9. Is a skip link present and working where navigation warrants it?
10. Do arrow keys work in tabs, menus, comboboxes, and other composite widgets?
11. Does Escape close overlays and return focus (see modals.md)?
12. Is a visible focus indicator present on every interactive element (see visual-presentation.md)?

## Common mistakes to catch

- Click handlers on `<div>`/`<span>` with no keyboard equivalent (no `onKeyDown`, no role, no `tabindex`).
- Hover-only interactions with no keyboard trigger.
- Drag-and-drop with no keyboard alternative.
- Custom dropdowns that open on click but ignore the arrow keys.
- Focus left on a removed DOM element, dropping the user to `<body>`.
- `mousedown`/`mouseup` handlers with no `keydown`/`keyup` counterpart.
- `outline: none` / `outline: 0` with no alternative visible focus style.
- Positive `tabindex` used to "fix" order that should be fixed in the DOM.
