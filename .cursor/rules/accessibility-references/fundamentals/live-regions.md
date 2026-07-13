<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Live regions and dynamic announcements

When content changes on screen without a page reload, sighted users see it immediately — screen reader users hear nothing unless a live region announces it. Live regions are the bridge between a visual update and assistive technology (AT) awareness. They mainly serve screen reader users; the broader rule that *focus* must also be managed on dynamic change lives in keyboard.md, and dialogs that demand attention belong in modals.md.

When building, reach for a Zendesk UI or design system component first (the routing table in design-system.md finds one): components such as notifications, toasts, and loading indicators ship their own live region, so the cleanest fix is often to adopt the component rather than hand-roll `aria-live`. What follows is the baseline for when you wire announcements yourself, and it is equally the audit reference — the rules read the same whether you are adding a live region or judging whether dynamic content announces at all. The examples are React/TypeScript (see the React note below for the conditional-render pitfall that is specific to the stack); the rules hold in any framework.

- [Core rule](#core-rule)
- [Politeness levels and roles](#politeness-levels-and-roles)
- [Live-region attribute reference](#live-region-attribute-reference)
- [Implementation rules](#implementation-rules)
- [Common patterns](#common-patterns)
- [React note](#react-note)
- [When not to use a live region](#when-not-to-use-a-live-region)
- [On the horizon: `ariaNotify()`](#on-the-horizon-arianotify)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Core rule

If content changes visually and a sighted user would notice, a screen reader user must be informed. The only question is how urgently — and the answer is almost always "politely."

## Politeness levels and roles

### `aria-live="polite"` — for almost everything

The screen reader finishes its current phrase, then reads the update without interrupting. Use it for search and filter result counts ("5 results available"), form success messages ("Changes saved"), content-loaded notices, sort-order changes, pagination ("Page 2 of 5"), and non-critical status ("Connected", "Synced").

### `aria-live="assertive"` — rarely

The screen reader interrupts whatever it is reading to announce immediately. Reserve it for genuinely critical, time-sensitive messages: "Session expired, please log in again", "Connection lost", "Unsaved changes will be lost". Never use assertive for routine updates — interrupting is disorienting. When unsure, use polite.

### Implicit-live roles

- `role="status"` — implicit `aria-live="polite"`; for frequently-updating status (`<div role="status">5 items in cart</div>`).
- `role="alert"` — implicit `aria-live="assertive"`; for error conditions. Per the APG Alert pattern: never move focus to an alert; an alert already in the DOM at page load is *not* announced (the page-load announcement wins); avoid alerts that auto-dismiss before the user can read them; do not fire them so often they keep interrupting.
- `role="log"` — implicit polite; for sequential append-only content (chat, activity feed, console).
- `role="timer"` — for elapsed/remaining time; does *not* imply `aria-live`, so keep it `aria-live="off"` and announce milestones separately rather than every tick.
- `<output>` — has an implicit `role="status"`; use it for calculation or form results (`<output for="qty price">$24.00</output>`).

## Live-region attribute reference

- **`aria-atomic`** — `true` announces the *entire* region on any change (use for status messages where context matters, e.g. "3 of 10 items"); the default `false` announces only the changed nodes (use for a chat log where only the new line matters).
- **`aria-relevant`** — which change types announce: `additions` (new nodes), `removals`, `text`, or `all`. The default `additions text` suits most cases; `removals` is rare ("user left the chat").
- **`aria-busy`** — set `true` before a batch of DOM changes and `false` after, so the screen reader announces only the final state instead of every intermediate one.

## Implementation rules

- **The region must exist first.** It has to be in the DOM *before* its content changes. Creating the element and setting its text at the same moment usually does not announce.

```html
<!-- GOOD: region present on load, text set later -->
<div aria-live="polite" id="search-status"></div>
<script>
  document.getElementById('search-status').textContent = '5 results available';
</script>
```

- **Update text content, do not replace the element.** Changing `textContent` triggers the announcement; replacing the element, or swapping `innerHTML`, often does not.
- **Keep announcements short.** The screen reader reads the whole region on change — "5 results", not a full sentence of context.
- **Debounce rapid updates.** For search-as-you-type or a dragged slider, wait for a pause (around 500ms) before announcing, or the screen reader garbles overlapping speech.
- **Hide visually, never with `display: none`.** If the announcement should not show on screen, use the visually-hidden pattern (absolute position, 1px clip) — screen readers ignore `display: none` and `visibility: hidden` entirely. Zendesk's design system ships a visually-hidden helper; prefer it over a hand-rolled class.

## Common patterns

- **Search / filter results** — a polite, often visually-hidden region set to the count, or "No results found".
- **Loading** — announce "Loading…" then "Content loaded"; for anything over ~2 seconds, do not leave the user in silence.
- **Form submission** — a polite region for success; switch to `role="alert"` (or move focus to an error summary — see forms.md) for errors.
- **Toasts** — a polite region; never move focus to a toast, keep the message brief, and do not stack many in quick succession.
- **Progress** — a `role="progressbar"` with `aria-valuenow`/`-valuemin`/`-valuemax`, plus a polite region that announces *milestones* (25/50/75/100%), not every percentage.
- **Inline editing** — a polite region set to "Saved", cleared shortly after so the next save announces fresh.

## React note

Render the live region unconditionally and drive its content with state — never conditionally mount the region itself, or it is created and filled at once and will not announce.

```jsx
// GOOD: region always present
const [status, setStatus] = useState('');
return <div aria-live="polite">{status}</div>;

// BAD: region conditionally rendered
{status && <div aria-live="polite">{status}</div>}
```

## When not to use a live region

A live region is for status text that does not warrant moving focus. Choose a different mechanism when:

- The content is interactive or rich (buttons, headings) — use a dialog (modals.md), not a live region.
- A state change has a dedicated attribute — use `aria-expanded`/`aria-pressed`/`aria-selected` on the control instead of announcing the change.
- The change demands action — manage focus (keyboard.md), e.g. move focus to an error summary or the new page heading on an SPA route change.

## On the horizon: `ariaNotify()`

`ariaNotify()` (WAI-ARIA 1.3) is an emerging API that speaks a string to the screen reader directly — `el.ariaNotify("5 results")`, with an optional `{ priority: "high" }` to interrupt — and none of the region-must-exist-first, update-`textContent`, debounce machinery above.

It is experimental and not broadly supported (early, and largely single-browser at the time of writing — verify current assistive-technology support before relying on it). Until support is broad and proven with real AT, keep using `aria-live`, and do not flag a working live region as outdated for not using it.

When it does land, the same discipline applies: announce only what a sighted user would notice, and never narrate a state that `aria-expanded`/`aria-pressed` already conveys. The temptation to over-narrate is the main risk — treat it as a last resort for what genuinely cannot be solved another way, exactly as with the rest of ARIA (see aria.md).

## Validation checklist

1. Does every dynamic content update have a live region or deliberate focus management?
2. Are live regions in the DOM before their content changes?
3. Is `aria-live="assertive"` used only for genuine critical alerts?
4. Are rapid updates debounced?
5. Are operations over ~2 seconds announced?
6. Are announcements short and meaningful?
7. Are live regions hidden with the visually-hidden pattern, never `display: none`?
8. Is `textContent` used to update (not `innerHTML` or element replacement)?
9. In React, is the live region rendered unconditionally?
10. Are toasts announced without stealing focus?
11. Is `aria-atomic` set correctly (true for status messages, false for logs)?
12. Is `aria-busy` used to suppress intermediate announcements during batch updates?
13. Do alerts avoid auto-disappearing without user control, and stay out of the initial page-load DOM?

## Common mistakes to catch

- No live region at all for search/filter changes — the user hears nothing.
- `aria-live` on a container that gets *replaced* rather than updated.
- `aria-live="assertive"` on a routine count, interrupting constantly.
- A live region created at the same instant as its content.
- Several live regions updating at once (the screen reader picks one, drops the rest).
- Missing loading announcements — the user does not know anything is happening.
- `display: none` used to hide a live region, so it never announces.
