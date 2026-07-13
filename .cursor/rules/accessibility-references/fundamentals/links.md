<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Links: Purpose, naming, and link-vs-button

Links are one of the most common accessibility failures on the web. Screen reader users often navigate by pulling up a list of every link on a page — if they all read "Read more" or "Click here", that list is useless. Voice-control users speak link text to follow it. This guide covers link-text clarity, uniqueness, new-window and file-type warnings, and the link-versus-button distinction. AT below is assistive technology.

This is mostly audit-and-author work: link text is a content decision, and whether something should be a link or a button is a semantics decision no component makes for you. Where a component applies (a Zendesk UI or design system `Anchor`/`Button`), reach for it first via the routing table in design-system.md — and note that picking the link component for an action, or the button component for navigation, reintroduces exactly the link-versus-button defect this guide flags. The examples are React/TypeScript; the rules hold in any framework.

- [WCAG criteria](#wcag-criteria)
- [Ambiguous link text](#ambiguous-link-text)
- [What to check](#what-to-check)
- [Fixing ambiguous links](#fixing-ambiguous-links)
- [Links vs buttons](#links-vs-buttons)
- [Label in name](#label-in-name)
- [Framework patterns](#framework-patterns)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## WCAG criteria

- **2.4.4 Link Purpose (In Context) — Level A.** The purpose of each link can be determined from its text alone, or from its text together with its programmatically-determined context (the surrounding sentence, list item, table cell, or its own heading). This is the operating target.
- **2.4.9 Link Purpose (Link Only) — Level AAA.** The purpose can be determined from the link text *alone*, with no surrounding context. Stricter — flag failures as recommendations, not blockers, since Zendesk targets AA.

## Ambiguous link text

These visible texts carry no purpose on their own and should be rewritten or given programmatic context: "click here", "here", "read more", "learn more", "more", "more info", "details", "info", "go", "see more", "continue", "start", "view", "open", "download" (download *what*?), and a raw URL used as the link text. The fix is almost always to make the text describe the destination — "Download the 2025 annual report" rather than "Click here".

Some patterns are context-dependent and only acceptable with programmatic context supplied:

- "Read more" inside a card or article — acceptable only if `aria-label`/`aria-labelledby` carries the full context.
- "View details" in a table row — acceptable only if the accessible name includes the row's subject (`aria-label="View details for Order #1234"`).
- An icon-only link — acceptable only with a descriptive `aria-label`.

## What to check

- **Generic text.** Visible link text (trimmed, case-insensitive) that matches an ambiguous phrase above, or starts with one followed by little else ("Click here to download").
- **Repeated identical text to different destinations.** Three "Read more" links pointing at three different pages — differentiate them, either by rewriting the visible text or by giving each a distinct `aria-label`.
- **URL as link text.** `<a href="…">https://www.w3.org/TR/WCAG22/</a>` should read "WCAG 2.2 specification".
- **Adjacent duplicate links.** An image link and a text link sitting side by side and going to the same place should be a single link wrapping both (the image then gets `alt=""`).
- **New windows.** A link with `target="_blank"` should warn the user — visible text "(opens in new tab)" or an `aria-label` that includes it — and carry `rel="noopener noreferrer"`.
- **Non-HTML resources.** A link to a PDF, doc, or spreadsheet should state the file type and size: "Annual Report 2025 (PDF, 2.4 MB)". Use the `download` attribute for downloads.

## Fixing ambiguous links

In order of preference:

1. **Rewrite the visible text** so it describes the destination — best for everyone. `<a href="/services">Learn about our services</a>` rather than "click here".
2. **`aria-label` for context** when the visible text genuinely cannot change (a design constraint). The label must *contain* the visible text (see Label in name).

```html
<a href="/guides/forms" aria-label="Read more about accessible forms">Read more</a>
```

3. **`aria-labelledby`** to compose the name from existing elements (e.g. the card's heading plus the link's own text).
4. **Visually hidden text** appended to the visible text: `Read more<span class="visually-hidden"> about accessible forms</span>`. Prefer the design system's visually-hidden helper over a hand-rolled class.

## Links vs buttons

Use the element that matches the behavior — the rule of thumb is *links go somewhere, buttons do something*, and the role the screen reader announces has to match what happens:

- `<a href="…">` navigates to a URL, page, or section. AT announces "link".
- `<button>` performs an action (submit, toggle, open a dialog). AT announces "button".

This is not pedantry. For someone who uses a screen reader or speech input every day, these two elements are among the most common things they operate, so their reliability matters the way a keyboard key does — an "e" that worked only 90% of the time would be infuriating. Getting the element right is what keeps that reliability.

**Keyboard activation differs between them**, which is both a reason to use the native element and a tell when one is faked: a link activates on **Enter only**, while a button activates on **Enter *or* Space**. Native `<a>` and `<button>` get this for free; a hand-rolled control does not. A "button" that ignores the Space key is a strong sign the wrong element (often an `<a>` or a `<div>`) is standing in for a real `<button>`.

**A real `<a>` also carries behavior a faked link silently loses:** the right-click menu (open in new tab/window, copy the link), the destination shown in the status bar on hover, in-page anchor jumps (`href="#section"`), and browser-driven downloads. A `<div>` or `<button>` dressed up as a link gives users none of it.

The `href` is what makes an anchor a link. An `<a>` *without* a valued `href` (no `href` at all, or `href=""`) has no `link` role in the accessibility tree — most screen readers do not recognize it as a link, so it never announces as one and never appears in the screen reader's links list, and it is not keyboard-focusable. CSS that makes it *look* like a link or button does not change this; the role comes from the markup, not the styling. So an `<a onClick={…}>` with no real `href` is invisible and inoperable to AT, the most common form of this defect in React, where it is easy to wire a click handler and skip the `href`.

The fix depends on what the element actually does:

- **It navigates** — give it a real, valued `href` (the destination URL or route). A router `<Link>`/`Anchor` does this for you via its `to`/`href` prop; passing that prop is what produces the working `href`.
- **It performs an action** (submit, toggle, open a dialog) — it was never a link; make it a `<button>`. A control that *acts* rather than navigates should be a real `<button>`, even when styled to look like a link.

Only as a genuine last resort — when neither fits and the markup truly cannot be a `<button>` or get an `href` — give it `role="button"`, `tabindex="0"`, and handlers for **both** Enter and Space by hand (a native `<button>` fires on either, so the faked one must too — see keyboard.md and aria.md). Prefer the native element every time.

### Styling can differ to signal which is which

Visual affordance helps users predict what a control does before they operate it: underlined text reads as "goes somewhere," and a pill or rounded-rectangle shape reads as "does something." A call-to-action link that looks button-like is fine *when context disambiguates* — a pill-shaped "Read the full story" won't be mistaken for a form button, and an "Edit" control styled as a text link with a pencil icon clearly signals an inline action. When a link and a button end up styled alike, differentiate them with shape or supporting iconography (a right-pointing arrow signals navigation — "this goes somewhere"; flip it for right-to-left languages). The visual style is about *predicting* behavior; it never changes the underlying role, which still comes from the element and its `href` (above).

There is no single correct answer for every case: where one team styles an action as a button and another uses a link, both can be right as long as the element matches the behavior and the affordance does not mislead. The non-negotiable is the element-to-behavior match, not the styling.

## Label in name

When `aria-label` overrides visible link text, the label must contain the visible text as a substring (WCAG 2.5.3). Voice-control users say what they see; if the link shows "Read more" but the `aria-label` is "Continue to the forms article", the spoken command "click Read more" fails. Keep "link" out of the text, too — the role is already announced, so "Link to pricing" becomes a redundant "link, link to pricing".

## Framework patterns

The same rules apply in JSX and React Router; a generic label in a `.map()` is the most common offender.

```jsx
{/* BAD: every item renders the same "Read more" */}
{posts.map(post => (
  <article key={post.id}>
    <h3>{post.title}</h3>
    <a href={`/blog/${post.slug}`}>Read more</a>
  </article>
))}

{/* GOOD: descriptive link wrapping the title */}
{posts.map(post => (
  <article key={post.id}>
    <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
    <p>{post.excerpt}</p>
  </article>
))}

{/* ALSO GOOD: keep "Read more" visible, add a dynamic aria-label that includes it */}
<a href={`/blog/${post.slug}`} aria-label={`Read more about ${post.title}`}>Read more</a>
```

The same holds for a router `<Link>` (or a design system `Anchor`): pass a descriptive `aria-label` when the visible text must stay generic.

## Validation checklist

1. Does every link's text describe its purpose, alone or with programmatic context?
2. Are there any "click here", "read more", "learn more", or bare-URL links?
3. Do links with identical text all point to the same destination, or are repeats differentiated with `aria-label`/`aria-labelledby`?
4. Do links inside cards or table rows carry enough context (descriptive text or `aria-label`)?
5. Are icon-only links labelled?
6. Do new-tab links warn the user, and do non-HTML links state file type and size?
7. Are adjacent image+text links to one destination combined into a single link?
8. Are links used for navigation and buttons for actions — and does every `<a>` have a valued `href` (so it actually has a `link` role), with action-only `<a onClick>` elements converted to `<button>`?
9. Does any hand-rolled `role="button"` control respond to **both** Enter and Space (a native `<button>` does; a faked one that ignores Space signals the wrong element)?
10. Where `aria-label` overrides visible text, does it contain that text (Label in Name)?

## Common mistakes to catch

- "Click here" and "Read more" — the most common link failures on the web.
- Multiple "Learn more" links on one page with no differentiation.
- A whole card wrapped in a link with no discernible accessible name.
- Icon-only links (social icons) with no `aria-label`.
- A control styled as a button that should be a real `<button>` — or a faked button that responds to Enter but not Space.
- An `<a>` with no valued `href` (often `<a onClick>` in React) — it has no `link` role, so AT cannot see or operate it; give it a real `href` if it navigates, or make it a `<button>` if it acts.
- An accessible name that does not include the visible text (2.5.3 violation).
- File-download links that omit type and size.
