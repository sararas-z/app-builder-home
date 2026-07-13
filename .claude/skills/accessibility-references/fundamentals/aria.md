<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# ARIA: Roles, states, names, and landmarks

The general ARIA principles — the rules that apply across every component, as opposed to the ARIA specific to one pattern. ARIA (Accessible Rich Internet Applications) is a set of HTML attributes that expose roles, states, and properties to assistive technology (AT). This guide holds the principles that hold everywhere; the ARIA tied to a specific pattern (a dialog, a live region, a form control) lives in that pattern's own guide, which this file points to.

- [Where ARIA sits in the design system ladder](#where-aria-sits-in-the-design-system-ladder)
- [First rule of ARIA](#first-rule-of-aria)
- [When ARIA is the only tool](#when-aria-is-the-only-tool)
- [ARIA you must never add](#aria-you-must-never-add)
- [Accessible names and descriptions](#accessible-names-and-descriptions)
- [Never nest interactive controls](#never-nest-interactive-controls)
- [Landmark and region overuse](#landmark-and-region-overuse)
- [Pattern-specific ARIA lives elsewhere](#pattern-specific-aria-lives-elsewhere)
- [Using the ARIA Authoring Practices Guide](#using-the-aria-authoring-practices-guide)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Where ARIA sits in the design system ladder

ARIA is the *last* resort, not the first. The "design system first" ladder in the required reading (foundations.md) works down five rungs, sorted by how much accessible behavior is pre-encoded for you: (1) a Zendesk UI component, (2) a design system component (Garden/Flora), (3) a design system container (headless hooks like `useModal`, `useAccordion`, `FocusJail`), (4) semantic native HTML, and only then (5) ARIA to fill the gaps native HTML cannot. Hand-written ARIA is rungs 4 and 5 — reach for it only after the higher rungs do not fit (find a component or container via the routing table in design-system.md). A design system component already encodes the right roles, states, and names, so the cleanest "ARIA fix" is often to stop hand-rolling ARIA and adopt the component or container instead.

When you do hand-write ARIA — and in Zendesk's React and styled-components stack you do so for every custom widget, because a styled `<div>`/`<span>` ships with no role, name, or state — these general principles are both the build reference and the audit checklist: the rules read the same whether you are writing the markup or judging markup someone else wrote.

## First rule of ARIA

Do not use ARIA if native HTML can express the semantics. A `<button>` is always better than `<div role="button">`; a `<dialog>` is always better than `<div role="dialog">`. Incorrect ARIA is worse than no ARIA — it actively breaks the AT experience by announcing a role the element does not actually behave like. Check native HTML first, ARIA second.

The first rule, and the whole "last resort" framing, is about ARIA *roles* — a native element with the role baked in beats `role="..."` on a `<div>`. It is *not* a reason to avoid ARIA wherever it appears, because the rule does not extend to ARIA states and properties.

## When ARIA is the only tool

For a large class of dynamic state, ARIA is mandatory — HTML has no native attribute that conveys it, so a perfectly semantic element still needs ARIA to be accessible. This is not a First-Rule violation; it is exactly the gap ARIA exists to fill, and a *missing* state here is a real defect to flag, not an over-use to strip.

- **`aria-expanded`** — whether the collapsible region a control owns is currently open. A native `<button>` toggling a menu, disclosure, or accordion panel has no way to announce open-vs-closed without it; AT users otherwise cannot tell the state changed.
- **`aria-pressed` / `aria-selected` / `aria-checked`** — the on/off, selected, or checked state of a toggle button, option, or custom checkbox where no native checked element is in use.
- **`aria-current`** — which item in a set is the current one (the active page in a nav, the current step in a flow).
- **`aria-controls` / `aria-describedby` / `aria-labelledby`** — relationships between elements (this control operates that region; this field is described by that help text) that HTML structure alone does not express.

So the two rules sit side by side without conflict: prefer native HTML for *roles*; reach for ARIA — and require it — for *states and relationships* native HTML cannot represent. When the design system component or container already manages a control's open/closed or pressed state, let it; the defect to catch is hand-built interactive markup that changes visually but never updates (or never had) the matching ARIA state.

## ARIA you must never add

These elements already carry an implicit role. Adding the matching ARIA role is redundant and can cause double announcements:

- `<header>` — already a `banner` landmark.
- `<nav>` — already a `navigation` landmark.
- `<main>` — already a `main` landmark.
- `<footer>` — already a `contentinfo` landmark.
- `<button>` — never add `role="button"`.
- `<a href>` — never add `role="link"`.
- `<input type="checkbox">` — never add `role="checkbox"`.
- `<select>` — never add `role="listbox"`.

Exception: multiple `<nav>` elements on one page each need an `aria-label` to tell them apart ("Main navigation", "Footer navigation").

The flip side of requiring state (see "When ARIA is the only tool") is keeping it honest: `aria-expanded`, `aria-selected`, `aria-checked`, and `aria-pressed` must *update* when the underlying state changes — a state attribute frozen at its initial value is as misleading as none at all — and `aria-controls`/`aria-labelledby`/`aria-describedby` must point to IDs that actually exist in the DOM. A stale or dangling reference is a real defect.

## Accessible names and descriptions

Every interactive element needs an accessible name. These are the cardinal rules from the W3C ARIA Authoring Practices Guide for naming interactive elements:

- **Heed warnings** — never use a naming technique the ARIA specification warns against for that role.
- **Prefer visible text** — source the name from visible text (a native `<label>`, `aria-labelledby` pointing at visible content) over an invisible string (`aria-label`) whenever you can.
- **Prefer native techniques** — native HTML labeling (`<label>`, `<caption>`, `<legend>`, `<figcaption>`) before ARIA naming.
- **Avoid browser fallback** — do not rely on `title` or `placeholder` as the accessible name; browsers use them as unreliable, often-invisible fallbacks.
- **Compose brief, useful names** — concise (1–3 words ideally), describe function not form, lead with the distinguishing word, and never include the role name.

### Name calculation precedence

Browsers compute the accessible name in this order, first match wins:

1. `aria-labelledby` (references other visible elements — highest priority).
2. `aria-label` (a hidden string attribute).
3. Native HTML mechanisms (`<label>`, `<caption>`, `<legend>`, `alt`, SVG `<title>`).
4. Child text content (for roles that allow naming from contents: button, link, tab, menuitem).
5. `title` attribute (fallback — avoid relying on it).
6. `placeholder` (last-resort fallback — never rely on it).

### `aria-label` hides descendant content

When `aria-label` is applied to an element whose role supports "naming from contents" (a heading, button, or link), the `aria-label` *replaces* all descendant text for AT — the descendants become invisible. Do not put `aria-label` on headings, paragraphs, or other content containers; use it only on interactive elements that need a name different from their visible text.

```html
<!-- BAD: AT hears only "Widget usage"; the numbers are lost -->
<h2 aria-label="Widget usage">
  <span>37</span>
  <span>widgets deployed this month</span>
</h2>

<!-- GOOD: AT reads the actual content -->
<h2>37 widgets deployed this month</h2>
```

### Label in name

When `aria-label` overrides visible text on a control, the accessible name must contain the visible text as a substring (WCAG 2.5.3 Label in Name). Voice-control users say what they see — if the button reads "Save" but the `aria-label` is "Store changes", the spoken command "click Save" fails.

### Icons and decorative elements

Hide icons from AT; they add verbosity without meaning. An SVG or icon-font element beside visible text gets `aria-hidden="true"`. An icon-only control gets its name on the *interactive parent*, never on the icon — and never both, which double-announces.

```html
<!-- Icon beside text: hide the icon -->
<button><svg aria-hidden="true">...</svg> Save</button>

<!-- Icon-only: name the button, hide the icon -->
<button aria-label="Close dialog"><svg aria-hidden="true">...</svg></button>
```

### Descriptions

Descriptions supply supplementary detail beyond the name: `aria-describedby` references visible elements; `aria-description` is an inline string (newer, less supported); `title` acts as a description when the name comes from elsewhere. Reach for `aria-describedby` first.

## Never nest interactive controls

An interactive element must never be coded inside another interactive element — a button inside a button, a link inside a clickable row, an overflow menu inside a clickable list item. The inner control becomes an empty tab stop: a keyboard user may reach it, but a screen reader does not announce it as its own control, so the action it offers is effectively hidden. The fix is to make the controls *siblings*, not parent and child, even when they look grouped visually.

Cases that recur in Zendesk UI:

- A delete button inside a draggable item.
- A remove button inside an accordion header.
- An overflow menu, or an anchor, inside a clickable list or table row.
- A tooltip-trigger button inside a tab.

This is a `4.1.2 Name, Role, Value` defect (the inner control's role and name are not conveyed). It is also exactly what the styled-components stack invites: nesting two clickable styled `<div>`s reads fine visually and is broken for AT. Flag any interactive element rendered as a descendant of another.

## Landmark and region overuse

Landmarks let AT users jump between the major sections of a page. Too many of them turn that map into noise. Per the APG, a `region` landmark is for content "sufficiently important for users to be able to navigate to the section" — most `<section>` elements on a long page should *not* be region landmarks, because heading navigation (the H key) already provides section discovery.

A `<section>` becomes a `region` landmark only when it has an `aria-label` or `aria-labelledby`; without one it is a plain grouping element. Label a section only when it is a genuinely important navigable destination beyond what headings already give.

When a section does warrant a landmark and begins with a heading, prefer `aria-labelledby` pointing at that heading over a separate `aria-label`:

```html
<!-- BAD: landmark nav hears "Upcoming workshop", heading nav hears
     "GIT Going with GitHub" — they look like two different sections -->
<section aria-label="Upcoming workshop">
  <h2>GIT Going with GitHub</h2>
</section>

<!-- GOOD: one consistent identity -->
<section aria-labelledby="workshop-heading">
  <h2 id="workshop-heading">GIT Going with GitHub</h2>
</section>

<!-- ALSO GOOD: no landmark at all when heading navigation suffices -->
<section>
  <h2>GIT Going with GitHub</h2>
</section>
```

What to flag:

- `<section aria-label="X">` that also has a heading — should use `aria-labelledby` pointing at the heading; and if `aria-label` would just duplicate the heading text, it is redundant.
- `<section aria-label="X">` where X differs from the heading — landmark and heading navigation disagree, confusing the user.
- `role="region"` on code snippets, install-command blocks, demo panels, stats bars, or promotional banners — these are not navigable destinations, and content inside `<main>` is already in a landmark.
- A page exceeding the canonical landmark count. A typical informational page needs only banner, navigation(s), main, and contentinfo (about 5–6); region landmarks are rare additions.
- A fix that changes `<div>` to `<section>` just to satisfy "`aria-label` needs a role", when the real fix is to remove the `aria-label`.

The fix for an unnecessary region is to drop the `aria-label` (and revert to `<div>` if the grouping no longer carries meaning), letting heading navigation handle discovery.

## Pattern-specific ARIA lives elsewhere

These general principles deliberately stop short of any single widget's ARIA — that is the pattern-specific side, and each pattern has a dedicated guide so its rules live in one place:

- **Dialogs, modals, alert dialogs, drawers, popovers** — modals.md (focus trap, landing, return, `aria-modal`, `role="alertdialog"`).
- **Live regions and dynamic announcements** — live-regions.md (`aria-live` politeness, `role="status"`/`alert`/`log`, `aria-atomic`/`-relevant`/`-busy`).
- **Forms, comboboxes, error association** — forms.md (`<label>`, `aria-describedby`, `aria-invalid`, `role="combobox"`, `aria-autocomplete`).
- **Composite-widget focus and keyboard** — keyboard.md (tabs, menus, tree, roving `tabindex`, `aria-activedescendant`, arrow-key patterns).

For widgets without a dedicated guide (tabs, accordions, carousels), reach for a design system component or container first; if you must build one, take its roles, states, and keyboard model from the relevant W3C APG pattern's prose ("About This Interaction" and "Keyboard Interaction") rather than improvising — but build the markup from semantic HTML and these guides, not by copying the APG's code examples or CodePen links (see "Using the ARIA Authoring Practices Guide" below). Tabs and accordions are composite widgets whose keyboard model lives in keyboard.md.

## Using the ARIA Authoring Practices Guide

The W3C ARIA Authoring Practices Guide (APG) pattern library — <https://www.w3.org/WAI/ARIA/apg/patterns/> — is the standard reference for how a widget should behave, and several rules in this guide and its siblings draw on it. Treat it as *partially trusted*, and split it by section:

- **Rely on the prose.** The **"About This Interaction"** and **"Keyboard Interaction"** sections authoritatively describe a pattern's purpose, roles, states, and key bindings. Cite and follow these.
- **Do not lift the code.** Do **not** copy the APG's **code examples**, and do **not** follow or cite its **CodePen** links (`https://codepen.io/…`). The APG's sample code is known to ship imperfect, occasionally inaccessible implementations, and CodePen embeds are untrusted user content.

So the workflow when a pattern has no design system component is: take the interaction and keyboard model from the APG prose, then build the markup from semantic HTML, the rules in these concern guides, and the WAI-ARIA spec — never by pasting APG code. This is the same "standards inform the model, the design system and semantic HTML supply the implementation" stance the ladder takes everywhere.

## Validation checklist

1. Does every interactive element have an accessible name?
2. Are ARIA *roles* used only where native HTML cannot express the semantics, while required ARIA *state* is present where native HTML cannot convey it (e.g. `aria-expanded` on a control that toggles a region)?
3. Do those ARIA states (`aria-expanded`, `-selected`, `-checked`, `-pressed`) also update when state changes?
4. Do `aria-controls`, `aria-labelledby`, and `aria-describedby` point to valid, existing IDs?
5. Are decorative icons and SVGs hidden from AT, with the name on the interactive parent?
6. Is `aria-label` kept off content containers (headings, paragraphs) where it would hide descendants?
7. When `aria-label` overrides visible text, does it contain that visible text (Label in Name)?
8. Are `<section aria-label>` landmarks reserved for genuinely navigable content, using `aria-labelledby` when a heading is present?
9. Does the page have a reasonable landmark count (roughly banner + navigation(s) + main + contentinfo)?
10. Is every interactive element a sibling of (not nested inside) other interactive elements?

## Common mistakes to catch

- Redundant roles on semantic elements (`role="button"` on `<button>`, `role="navigation"` on `<nav>`).
- `aria-label` on a heading or container, silencing its real content.
- `aria-controls`/`aria-labelledby` pointing at an ID that does not exist.
- Missing required state — a control that toggles a region with no `aria-expanded`, a custom toggle with no `aria-pressed` — where native HTML offers no equivalent.
- ARIA state that never updates (`aria-expanded="false"` left static on a control that does open).
- An interactive element nested inside another (button-in-button, anchor or overflow menu inside a clickable row) — the inner control is an unannounced tab stop.
- An icon-only control with no accessible name, announced only as "button".
- Both the icon and its parent labelled, producing a double announcement.
- `role="region"` or `<section aria-label>` sprinkled over decorative blocks, stats bars, and banners.
