<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Dialogs and modals

A broken modal is one of the worst accessibility failures: the user gets trapped with no way out, or interacts with the page behind it without knowing. This guide owns everything that overlays the page — modal dialogs, alert dialogs and confirmations, drawers and sheets, popovers and disclosure panels — and the focus behavior that makes them safe: trap, landing, return, and dismissal. The general focus model (tab order, the `inert` attribute, composite-widget keys) lives in keyboard.md; this guide owns the dialog case.

- [Reach for a component or container first](#reach-for-a-component-or-container-first)
- [Required structure](#required-structure)
- [Focus landing](#focus-landing)
- [Focus trapping and background inertness](#focus-trapping-and-background-inertness)
- [Focus return](#focus-return)
- [Escape and dismissal](#escape-and-dismissal)
- [Labeling and headings](#labeling-and-headings)
- [Alert dialogs](#alert-dialogs)
- [Drawers, sheets, and non-modal dialogs](#drawers-sheets-and-non-modal-dialogs)
- [Popover API](#popover-api)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Reach for a component or container first

This guide is the dialog behavior behind the modal you use — what good looks like and how to audit it. When building, work down the ladder (the routing table in design-system.md finds the component): a Zendesk UI or design system (Garden/Flora) modal component already encodes the focus trap, return, Escape handling, and labeling. If you need custom markup but standard dialog behavior, reach for a design system container (a headless hook such as `useModal` or `FocusJail`) so you do not hand-wire focus logic. Drop to native `<dialog>` only when no component or container fits — and to a `<div>`-built dialog only with a documented constraint, because that is where every rule below has to be wired by hand and where dialog bugs cluster (in React with styled-components, a styled `<div>` overlay has none of the dialog semantics, focus trap, or Escape handling until you add them). The examples are React/TypeScript; the rules hold in any framework. Auditing an existing dialog runs the other direction: these rules are how you tell whether a component was used correctly or a custom overlay broke the focus model.

## Required structure

Use the native `<dialog>` element with `showModal()`. It gives you focus trapping, Escape, and the top layer for free.

```html
<button id="trigger" aria-haspopup="dialog">Open settings</button>

<dialog id="settings-modal" aria-modal="true" aria-labelledby="modal-title">
  <button id="close-btn" aria-label="Close"><svg aria-hidden="true">...</svg></button>
  <h2 id="modal-title">Settings</h2>
  <!-- content -->
</dialog>
```

The trigger gets `aria-haspopup="dialog"`. A visible close button belongs in a consistent, reachable spot (typically top-right); an icon-only close button needs `aria-label="Close"`.

## Focus landing

Where focus lands on open depends on the dialog's purpose — do *not* reflexively focus the close button, which is usually a last resort rather than the primary action.

| Scenario | Focus target | Why |
| --- | --- | --- |
| Destructive confirmation (delete, discard) | The least destructive action (Cancel) | Prevents an accidental destructive action via Enter |
| Complex content (settings, forms, long text) | A static element (the title or first paragraph, given `tabindex="-1"`) | Lets the user read from the top before acting |
| Simple continuation (save, proceed) | The most-used action (Save/Continue) | Streamlines the common path |
| General / default | The first focusable element | The APG default |

```javascript
// Complex dialog: focus the heading so it is read first
const heading = modal.querySelector('h2');
heading.setAttribute('tabindex', '-1');
modal.showModal();
heading.focus();
```

## Focus trapping and background inertness

- `<dialog>` opened with `showModal()` traps focus natively: Tab and Shift+Tab cycle only within the dialog, and nothing behind it is reachable. Verify no stray `tabindex` on the backdrop or an outer container leaks focus out.
- `aria-modal="true"` tells assistive technology (AT) that everything outside the dialog is inert — the modern replacement for manually hanging `aria-hidden="true"` on every sibling. Only mark a dialog modal when both hold: code prevents interaction with the outside, *and* the styling visually obscures the page behind.
- For even stronger blocking, add the HTML `inert` attribute to the page content behind the modal (see keyboard.md); remove it when the dialog closes.

## Focus return

When the dialog closes — by Escape, the close button, or any dismissing action — focus must return to the element that opened it. Store a reference to the trigger before opening, and call `trigger.focus()` after `modal.close()`. Dropping focus to the top of the page on close is a common, disorienting bug.

## Escape and dismissal

- Escape must close the dialog. `<dialog>` handles this natively; verify it actually fires, and that focus returns to the trigger afterward.
- For a confirmation where Escape could lose data, intercept it and confirm first.
- A backdrop click that closes the dialog must also return focus, exactly like Escape.

## Labeling and headings

- `aria-labelledby` points at the heading's `id` to name the dialog.
- The dialog heading starts at `<h2>` — the page `<h1>` sits behind the modal; never use `<h1>` inside a dialog. Follow normal hierarchy within (H2, then H3, …).
- Use `aria-describedby` only for a short plain-text description (as in an alert dialog). Omit it when the body contains lists, tables, or form fields — `aria-describedby` flattens all referenced content into one string and destroys that structure.

## Alert dialogs

For a confirmation that demands a decision, use `role="alertdialog"`:

```html
<dialog role="alertdialog" aria-modal="true" aria-labelledby="alert-title" aria-describedby="alert-desc">
  <h2 id="alert-title">Delete project?</h2>
  <p id="alert-desc">This action cannot be undone. All data will be permanently removed.</p>
  <button id="cancel-btn">Cancel</button>
  <button id="confirm-btn">Delete</button>
</dialog>
```

Focus lands on the least destructive action (Cancel), `aria-describedby` links the explanation, and AT announces both title and description on open.

## Drawers, sheets, and non-modal dialogs

- **Drawers and sheets** (side panels) follow the modal rules exactly — `<dialog>` with `showModal()`, focus trapped, Escape closes, focus returns. Only the visual positioning differs (CSS); the accessibility requirements are identical.
- **Non-modal dialogs** let the user interact with the page behind them. Open with `dialog.show()` (not `showModal()`), do *not* set `aria-modal="true"`, do not trap focus (Tab can leave), and close on Escape or when focus moves away — returning focus to the trigger.

## Popover API

The HTML Popover API (`popover` attribute) gives lightweight overlay behavior with built-in light-dismiss and Escape handling — good for tooltips, menus, and other non-modal overlays.

```html
<button popovertarget="help-popover">Help</button>
<div id="help-popover" popover>
  <p>This field accepts your company registration number.</p>
</div>
```

Popovers are non-modal by default (no focus trapping), the browser handles Escape and click-outside, and they sit in the top layer (no z-index fights). Use `popover="manual"` to disable light-dismiss. Prefer a popover for simple overlays; prefer `<dialog>` with `showModal()` for a true modal.

## Validation checklist

1. Does it use a design system modal, a container, or native `<dialog>` with `showModal()` (not a hand-built `<div>`)?
2. Does focus land per the scenario rules (least-destructive for confirmations, the heading for complex content, first focusable otherwise)?
3. Is focus trapped inside while a modal dialog is open?
4. Does Escape close it?
5. Does focus return to the trigger on close (Escape, close button, and backdrop click alike)?
6. Is there a heading at H2 or lower, with `aria-labelledby` pointing at a valid heading ID?
7. Does the trigger have `aria-haspopup="dialog"`?
8. Is `aria-modal="true"` present on modal dialogs (and absent on non-modal ones)?
9. Is `aria-describedby` used only for short plain-text descriptions, not structured content?
10. Is there a visible, reachable close button, with icons inside the dialog hidden via `aria-hidden="true"`?
11. For alert dialogs, does focus land on the least destructive action?

## Common mistakes to catch

- A modal built from `<div role="dialog">` with no focus trapping.
- Focus landing on the heading when the scenario calls for an action button (or always on Close).
- No focus return on close — focus drops to the top of the page.
- Nested modals opened without a proper focus stack.
- A backdrop click that closes the dialog but does not return focus.
- `aria-hidden="true"` left on the dialog container after it opens.
- Scrollable dialog content that the keyboard cannot reach.
