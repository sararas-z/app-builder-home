<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Color, contrast, and visual presentation

Color choices decide whether people can read an interface. This guide covers contrast ratios, never relying on color alone, focus-indicator visibility, the `prefers-*` and `forced-colors` user-preference media queries, target size, text spacing, and reflow. It serves people with low vision, color vision deficiencies, light sensitivity, and vestibular conditions — and, through `prefers-reduced-motion`, anyone the motion would harm. The assistive technology (AT) it touches is mostly magnifiers, high-contrast modes, and OS-level preferences rather than screen readers.

This guide is both the build reference and the audit checklist for anything visual; the ratios and rules read the same whether you are choosing colors or judging colors already shipped. When building in Zendesk products, get color *through* the design system's semantic color variables (Garden/Flora) rather than raw hex — they are tuned to meet these ratios — and prefer a component, whose colors and focus styles come pre-checked, over hand-styling (the routing table in design-system.md finds one). In React with styled-components the color and focus styling is yours to write, so treat any raw hex value, off-palette color, or `outline: none` as something to verify. The media-query and JavaScript examples below apply to any framework.

- [Contrast requirements](#contrast-requirements)
- [How to check contrast](#how-to-check-contrast)
- [Never rely on color alone](#never-rely-on-color-alone)
- [Focus indicators](#focus-indicators)
- [User-preference media queries](#user-preference-media-queries)
- [Target size (2.5.8)](#target-size-258)
- [Text spacing (1.4.12)](#text-spacing-1412)
- [Reflow (1.4.10)](#reflow-1410)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Contrast requirements

These AA ratios are minimums, not targets to barely clear:

- **Normal text — 4.5:1** against its background. Applies to *all* text, including placeholders, captions, timestamps, and secondary copy. "It's just a caption" is not an exemption.
- **Large text — 3:1.** Large is 18px+ (or 14px+ bold). Verify the actual rendered size; headings often qualify but not always.
- **Non-text — 3:1** (WCAG 1.4.11). UI component boundaries (buttons, inputs, checkboxes, toggles), meaningful icons and graphics, and focus indicators must each reach 3:1 against adjacent colors.

## How to check contrast

When asserting a contrast pass or fail, compute the ratio rather than eyeballing it — extract the foreground and background colors from CSS (or resolve the design system variable) and apply the WCAG formula (relative luminance of each color, then `(lighter + 0.05) / (darker + 0.05)`). Computed contrast against the rendered background is also one of the runtime-only checks: where a browser-driving tool is available, verify it live; otherwise mark it "source-only, runtime unverified." Do not assume a named palette token is compliant — verify the specific pairing.

## Never rely on color alone

Every color-coded signal needs a second, non-color indicator (WCAG 1.4.1).

- **Status** — pair the color with text and/or an icon: not a bare red "Error", but an icon plus "Error: invalid email address". (Form errors: see also forms.md.)
- **Charts** — use patterns, shapes, or direct labels in addition to color; direct labels on data points beat a color-only legend.
- **Links in body text** — distinguish beyond color. An underline is the most reliable cue; without one, the link needs 3:1 contrast against the surrounding text *and* a non-color change on hover/focus.

## Focus indicators

Every interactive element needs a visible focus indicator (WCAG 2.4.7), and the design system's components ship one — a frequent defect is CSS that removes it (`outline: none`) without a replacement.

```css
:focus-visible {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}
```

- Use `:focus-visible`, not `:focus`, so the ring does not show on mouse click.
- The indicator needs 3:1 contrast against adjacent colors and must work on every background the element appears on, light and dark.
- Never `outline: none`/`outline: 0` without an alternative visible style.
- **Focus Appearance (2.4.13, AAA — the quality bar to aim for):** a focus indicator of at least a 2px-thick perimeter, with 3:1 change-of-contrast between focused and unfocused states. A two-color (light + dark) ring stays visible on any background:

```css
:focus-visible {
  outline: 2px solid #000;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #fff;
}
```

An inset indicator must be thicker (3px+), since it eats into the component instead of adding around it.

## User-preference media queries

Users declare needs at the OS level; honoring them is part of conformance and makes the UI genuinely adaptive.

- **`prefers-reduced-motion` (2.3.3).** Disable scroll-triggered animation, parallax, and auto-advancing carousels; for motion that carries meaning (a spinner), simplify rather than remove (crossfade instead of slide). Gate JS-driven animation on `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. Independently, never flash more than three times per second, and give any auto-playing or moving content a visible pause/stop control.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- **`prefers-contrast: more` / `less`.** Under `more`, eliminate subtle grays, thicken borders, and make semi-transparent overlays opaque; under `less`, soften harsh contrast but never drop text below 4.5:1.
- **`prefers-color-scheme: dark`.** Dark mode is an accessibility need (light sensitivity, migraine, low vision), not just a trend. Re-check *every* contrast pair in dark mode — inverting does not preserve ratios. Use a near-black background (`#121212`–`#1e1e1e`, not pure `#000`) to cut halation, near-white body text (`#e0e0e0`–`#f0f0f0`, not pure white), borders instead of shadows for elevation, and status colors re-tuned for the dark background. Watch placeholder text, which commonly fails as gray-on-dark-gray.
- **`forced-colors: active` (Windows Contrast Themes).** The browser replaces your palette with a system one — *not* the same as `prefers-contrast: more`. Custom `<div>`/`<span>` controls often vanish (use semantic HTML); icon background-images disappear (use inline SVG with `fill: currentColor`); gradients vanish (provide a border or text alternative); use system color keywords (`Canvas`, `CanvasText`, `ButtonFace`, `ButtonText`, `LinkText`, `Highlight`…) for intentional styling. Never set `forced-color-adjust: none` globally — only on a specific element whose every color state you manage by hand.
- **`prefers-reduced-transparency: reduce`.** Replace translucent backgrounds and `backdrop-filter` blur with a solid fallback.

All of these can be read and watched in JS via `window.matchMedia(...)`, since a user may toggle them mid-session.

## Target size (2.5.8)

Interactive targets must be at least **24×24 CSS pixels**, *or* have enough spacing that a 24px-diameter circle centered on each target does not overlap a neighbor. Exceptions: inline targets within a sentence, unmodified browser-default controls, and cases where a specific presentation is essential. Flag icon-only buttons under 24px without spacing compensation, and dense toolbars or chip rows where targets crowd. (44×44px is the more comfortable AAA touch target.)

## Text spacing (1.4.12)

Content must not clip or break when the user overrides spacing to: line height 1.5×, letter spacing 0.12×, word spacing 0.16×, paragraph spacing 2× the font size. Flag fixed-height containers with `overflow: hidden` that would clip expanded text, and `line-height` set in absolute pixels rather than a unitless multiplier.

## Reflow (1.4.10)

Content must reflow to a single column at **320 CSS pixels** wide (equivalent to 400% zoom on a 1280px viewport) without horizontal scrolling. Flag `min-width`/fixed `width` values that block reflow below 320px, two-dimensional scrolling for general content (data tables and complex visualizations are exempt), and a viewport meta tag that disables zoom. Reflow and computed spacing are runtime-only checks — verify them live when a browser tool is available, otherwise mark them source-only.

## Validation checklist

1. Does every text element meet 4.5:1 (or 3:1 for large text)?
2. Do UI components and meaningful graphics meet 3:1 against adjacent colors?
3. Is no information conveyed by color alone?
4. Are focus indicators visible at 3:1, ideally meeting 2.4.13 (2px perimeter, 3:1 change-of-contrast)?
5. Are body-text links distinguishable without color (underline or equivalent)?
6. Is `prefers-reduced-motion` honored, with no content flashing more than 3×/second?
7. Are dark-mode ratios re-verified rather than assumed from inversion?
8. Does placeholder text meet contrast in every theme?
9. Do error and status states use text and/or icons, not just color?
10. Are `prefers-contrast`, `forced-colors`, and `prefers-reduced-transparency` handled, and combinations tested?
11. Do interactive targets meet 24×24px (or have sufficient spacing)?
12. Does content survive the 1.4.12 text-spacing overrides without clipping?
13. Does content reflow at 320px wide without horizontal scrolling?

## Common mistakes to catch

- Low-contrast secondary text (captions, placeholders, timestamps) assumed to be exempt.
- A named palette token assumed compliant without checking the specific pairing.
- `outline: none` with no replacement focus style.
- Color as the sole signal for status, errors, or chart series.
- Dark mode shipped by inverting colors, leaving failing pairs.
- Pure black background / pure white body text in dark mode.
- Custom `<div>` controls that disappear under Windows Contrast Themes.
- Icon-only buttons under 24px with no spacing compensation.
- Fixed-pixel widths or `line-height` that break reflow and text-spacing overrides.
