<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Headings, document structure, and image alternatives

Two concerns that cohere as document semantics. Images without alt text are invisible to screen reader users; broken heading hierarchies make a page impossible to navigate by structure. This guide owns text alternatives (images, SVG, icons, media) and document structure (headings, landmarks, page title, language). Screen reader users feel both of these most acutely, though they serve assistive technology (AT) broadly.

This guide is mostly audit-and-author work — alt text and heading structure are content decisions a component cannot make for you. Where a component does apply (a Zendesk UI or design system layout supplying landmarks, an icon component that wants a label), reach for it first via the routing table in design-system.md. In Zendesk's React stack, an SVG icon component renders no accessible name until you give the interactive parent one, and a styled `<h2>` is still an `<h2>` only if you wrote `<h2>` — choosing a tag for its size rather than its level is a common defect. The examples are React/TypeScript; the rules hold in any framework.

You have a real capability worth using here: your `Read` tool can view image files. When a referenced image is available in the workspace, *look at it* and judge whether its alt text matches what it actually shows — do not assess alt quality from the filename alone.

- [Image analysis workflow](#image-analysis-workflow)
- [W3C image categories](#w3c-image-categories)
- [Alt text rules](#alt-text-rules)
- [SVG and icon fonts](#svg-and-icon-fonts)
- [Figures, picture, and CSS backgrounds](#figures-picture-and-css-backgrounds)
- [Video and audio](#video-and-audio)
- [Heading structure](#heading-structure)
- [Page title, language, and landmarks](#page-title-language-and-landmarks)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Image analysis workflow

When auditing images:

1. **Find them** — `<img>` in HTML/JSX, `<svg>`, `<video>`/`<source>`, CSS background images, image imports, and markdown images.
2. **View the ones you can** — read local image files directly. For a remote or templated `src` (`src={user.avatarUrl}`), note that it cannot be analyzed statically and flag it for manual review.
3. **Compare alt against content** — read the existing `alt`/`aria-label`/`aria-labelledby`, look at the image, and judge accuracy *in context* (the surrounding text and the image's role on the page).
4. **Rate and suggest** — classify each as good, inaccurate, incomplete, generic ("image"/"photo"/"icon"), missing, or wrong-category (decorative image with descriptive alt, or meaningful image with empty alt). When context genuinely cannot determine purpose, state the assumption and proceed (headless-safe) rather than blocking — but flag it so a human can confirm.

## W3C image categories

The category determines the alt approach (W3C WAI Images Tutorial); context decides the category — the same phone photo can be informative, functional, or decorative depending on its role:

| Category | Alt approach |
| --- | --- |
| Informative (photo, illustration) | Concisely describe the content |
| Decorative (embellishment only) | `alt=""` |
| Functional (inside a link/button) | Describe the action/destination, not the picture |
| Text image (contains readable text) | Alt = the text in the image |
| Complex (chart, diagram, infographic) | Short alt + a long description |
| Group (several images, one concept) | One gets full alt, the rest `alt=""` |
| Image map | Each `<area>` gets its own `alt` |

## Alt text rules

- **Every `<img>` gets an `alt` attribute** — no exceptions; the question is only what goes in it. A missing `alt` makes the screen reader read the filename.
- **Describe content, not appearance** — "Quarterly revenue: Q1 $2M, Q2 $2.5M…", not "a blue bar chart with five bars". And not redundant with adjacent text.
- **Functional images describe the action** — a logo linking home is `alt="Acme Corporation"` (the company, not "logo" and not "home page" — the role is already announced); a social icon link is `alt="Acme on Twitter"`.
- **Decorative images are hidden** — `alt=""` (add `aria-hidden="true"` as reinforcement on decorative SVGs). Empty alt is correct; *missing* alt is not.
- **Complex images need a long description** — a short alt plus an adjacent visible description (`<figure>` with a `<details>`, or text near the image) or `aria-describedby` pointing at a fuller description elsewhere.

## SVG and icon fonts

```html
<!-- Meaningful inline SVG -->
<svg role="img" aria-labelledby="t d">
  <title id="t">Monthly sales</title>
  <desc id="d">Sales rising from $10K in January to $45K in June</desc>
</svg>

<!-- Decorative SVG -->
<svg aria-hidden="true" focusable="false">...</svg>
```

A meaningful SVG gets `role="img"`, a `<title>` (its name), optionally `<desc>`, and `aria-labelledby` referencing them. A decorative one gets `aria-hidden="true"` and `focusable="false"`. Inside a button or link, hide the icon (`aria-hidden="true" focusable="false"`) and put the name on the parent — never name both the SVG and the parent (double announcement). Icon fonts follow the same rule: always `aria-hidden="true"` on the glyph, name on the interactive parent, and never rely on a ligature for the accessible name.

## Figures, picture, and CSS backgrounds

- **`<figure>`/`<figcaption>`** — the inner `<img>` still needs `alt`; the caption does *not* replace it. The caption is visible to everyone, the alt is the AT alternative — complementary, not identical. `<figcaption>` must be the figure's first or last child.
- **`<picture>`** — the `alt` goes on the inner `<img>`, not on `<picture>`; it must be accurate for every `<source>` variant.
- **CSS background images** are invisible to AT, so they must be purely decorative. If a background image carries meaning, move it to an `<img>` with alt, or add a visually-hidden text alternative.

## Video and audio

- **Video** — captions for all spoken content (1.2.2); audio descriptions for important visual-only content (1.2.5); a `controls` attribute; no autoplay (or muted with a visible pause control); a transcript recommended; an `aria-label` or visible heading identifying it.
- **Audio** — a transcript for all content (1.2.1); `controls`; no autoplay.

## Heading structure

Headings are how screen reader users skim and navigate a page.

- **Exactly one `<h1>`** per page — the page's purpose. Not the site logo repeated on every page.
- **Never skip levels** going down (`<h1>` to `<h3>` is wrong); returning to a higher level later is fine (`<h3>` back to `<h2>` starts a new section).
- **Level communicates structure, not size** — choose the level for the outline and style it with CSS; never pick `<h4>` because it "looks right".
- **Headings must be descriptive** — "Pricing plans", not "Section 1"; the headings list is a table of contents.
- **Modal headings start at `<h2>`** — the page `<h1>` sits behind the dialog (see modals.md).

When auditing, extract the heading outline and read it as a table of contents — if it does not make sense that way, the levels are wrong. Also flag `<div class="heading">` instead of a real heading, empty headings, and a heading nested inside an interactive element.

## Page title, language, and landmarks

- **Page title** — `<title>Page name - Site name</title>`, unique per page, describing its purpose; updated on SPA route changes (the screen reader announces it on load).
- **Language** — `lang` on `<html>` is mandatory (3.1.1) so AT pronounces content correctly; mark inline language changes with `lang` on the element (3.1.2), using valid BCP 47 codes. (This is distinct from translating display copy through `t()`, which the concern-coverage "Language & translation" row covers.)
- **Landmarks** — one `<main>`; `<header>`/`<footer>` at page level (not inside `<main>`); multiple `<nav>` elements differentiated with `aria-label`; `<aside>` for complementary content; a skip link to `<main>` (see keyboard.md).  Do not add redundant ARIA roles to these semantic elements, and do not over-create `region` landmarks — see aria.md.

## Validation checklist

1. Does every `<img>` have an `alt` attribute?
2. Do meaningful images have descriptive alt, verified against the image itself where viewable?
3. Do decorative images have `alt=""`, and functional images describe the action?
4. Do complex images have an extended description?
5. Are SVGs labelled or hidden correctly, with icon-only controls named on the parent?
6. Do `<figure>` images keep their own `alt`, and does `<picture>` put `alt` on the inner `<img>`?
7. Do videos have captions (and audio descriptions where needed), and audio a transcript?
8. Is there exactly one `<h1>`, with no skipped levels and descriptive text?
9. Are heading levels chosen for structure, not appearance, and does the outline read as a table of contents?
10. Is `<html lang>` set, `<title>` descriptive and unique (updated on SPA route change), and are landmarks used correctly with a skip link?

## Common mistakes to catch

- `alt="image"`, `alt="photo"`, `alt="icon"`, or a filename as alt text.
- A missing `alt` attribute (filename gets read aloud); or alt that just repeats adjacent text.
- Alt that does not match what the image shows (caught by viewing it).
- A decorative image given descriptive alt, or a meaningful one given `alt=""`.
- An SVG with neither `aria-hidden` nor a proper `title`/`desc`.
- `<h1>` used as the logo on every page instead of the page-specific title.
- Heading levels chosen for font size; `<div class="heading">` instead of a heading; empty headings.
- Missing or generic `<title>`, or missing `<html lang>`.
- A chart with `alt="chart"` instead of its data.
