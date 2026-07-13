<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Forms: Labels, errors, and controls

Forms are where people hand over their data — their name, payment, identity. A broken form is a blocked user. This guide covers labeling, help text, required fields, grouping, error handling, autocomplete, the harder controls (selects, comboboxes, file uploads, multi-step wizards), and the WCAG 2.2 authentication criteria.

This guide is the form behavior behind the controls you use — what good looks like and how to audit it. When building, prefer a Zendesk UI or design system (Garden/Flora) form component or container before hand-building any control below (the routing table in design-system.md finds one): its `Field`, `Input`, `Combobox`, and validation pieces already wire up labels, `aria-describedby`, and error association. Drop to raw markup only when none fits — and remember that in React with styled-components a styled input carries no label association until you add it. The examples are React/TypeScript (so the label attribute is `htmlFor`, and a controlled input drives its own error state); the rules hold in any framework. Auditing runs the other way: these rules are how you tell whether a `Field` was used correctly or a hand-built input lost its label, error, or focus handling.

- [Labels — the foundation](#labels--the-foundation)
- [Help text and descriptions](#help-text-and-descriptions)
- [Required fields](#required-fields)
- [Grouping with fieldset and legend](#grouping-with-fieldset-and-legend)
- [Error handling](#error-handling)
- [Autocomplete](#autocomplete)
- [Selects, checkboxes, and radios](#selects-checkboxes-and-radios)
- [Custom controls](#custom-controls)
- [Combobox / autocomplete pattern](#combobox--autocomplete-pattern)
- [File uploads](#file-uploads)
- [Multi-step forms](#multi-step-forms)
- [Accessible authentication and redundant entry](#accessible-authentication-and-redundant-entry)
- [Disabled vs read-only](#disabled-vs-read-only)
- [Validation checklist](#validation-checklist)
- [Common mistakes to catch](#common-mistakes-to-catch)

## Labels — the foundation

Every control must have a programmatically associated label. Visual proximity is not enough.

```html
<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email">
```

- `<label>` with a `for` that matches the input's `id` is the gold standard — clicking the label also focuses the control, which `aria-label`/`aria-labelledby` do *not* provide. (In React the attribute is `htmlFor`.)
- Never use `placeholder` as the only label — it disappears on input and has poor contrast.
- Use `aria-label` only when a visible label genuinely cannot exist (a search field next to a visible Search button; an icon-only clear button).
- Use `aria-labelledby` when the name comes from existing visible text or several elements.
- Wrapping the input inside `<label>` works but is less well-supported than explicit `for`/`id`.

## Help text and descriptions

Instructions beyond the label are linked with `aria-describedby`, which the screen reader reads after the label. Help text must be visible, not buried in a tooltip. Multiple descriptions can be space-separated (`aria-describedby="help format-hint"`).

```html
<label for="password">Password</label>
<input id="password" type="password" aria-describedby="pw-help">
<p id="pw-help">At least 8 characters with one number and one special character.</p>
```

## Required fields

```html
<label for="name">Full name <span aria-hidden="true">*</span></label>
<input id="name" type="text" required aria-required="true">
```

Use the native `required` attribute (it gives browser validation and an assistive technology (AT) announcement for free); add `aria-required="true"` as reinforcement. If you show an asterisk, hide it from AT with `aria-hidden="true"` (the `required` already announces "required") and explain the convention once at the top of the form. Never indicate required status by color alone.

## Grouping with fieldset and legend

Related inputs must be grouped so their shared context is announced. Radio groups and checkbox groups always need `<fieldset>` with `<legend>`; so do related field clusters (an address, payment details). Without it, a screen reader user hearing "Email" has no idea it is a *contact-method* choice.

```html
<fieldset>
  <legend>Preferred contact method</legend>
  <label><input type="radio" name="contact" value="email"> Email</label>
  <label><input type="radio" name="contact" value="phone"> Phone</label>
</fieldset>
```

## Error handling

The most commonly broken part of form accessibility. Get three things right: associate, describe specifically, and manage focus.

```html
<label for="email">Email address</label>
<input id="email" type="email" aria-describedby="email-error" aria-invalid="true">
<p id="email-error" role="alert">Please enter a valid email address.</p>
```

- `aria-invalid="true"` on the field in error; remove it when corrected.
- The message linked via `aria-describedby`, visible (not just an icon or red border), and specific — "Please enter a valid email address", not "Invalid input".
- A red border alone is not sufficient; pair color with text and, ideally, an icon (the icon `aria-hidden="true"`, since the text carries the message).

For multiple errors, provide a summary at the top and move focus to it on submit:

```html
<div role="alert" id="error-summary" tabindex="-1">
  <h2>There are 3 errors in this form</h2>
  <ul>
    <li><a href="#email">Email address: please enter a valid email</a></li>
    <li><a href="#zip">ZIP code: must be 5 digits</a></li>
  </ul>
</div>
```

`role="alert"` so it announces, `tabindex="-1"` so focus can move there, each item linking to its field. With no summary, move focus to the first invalid field. For inline validation, validate on blur or after a pause — not every keystroke — announce via `aria-live="polite"` or the `aria-describedby` association, remove the error the moment it is corrected, and never block input while validating.

## Autocomplete

Use `autocomplete` tokens on identity and payment fields — a WCAG 1.3.5 (Identify Input Purpose) requirement that also lets password managers and autofill work, which especially helps people with cognitive disabilities. Common tokens: `given-name`, `family-name`, `email`, `tel`, `street-address`, `address-level2` (city), `address-level1` (state), `postal-code`, `country-name`, `cc-name`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`.

## Selects, checkboxes, and radios

- **Select** — include a default/placeholder option; if you use `<optgroup>`, its `label` is the accessible name. Never build a custom select from `<div>`s without full ARIA and keyboard support — follow the listbox/combobox pattern (below) or use a design system component.
- **Individual checkbox** — wrap or associate a label; the label may contain a link (terms of service).
- **Tri-state checkbox** — set `checkbox.indeterminate = true` in JS for a "select all" that is partially checked.

## Custom controls

- **Toggle switch** — `role="switch"` with `aria-checked`, operable by Enter/Space, with an on/off indicator beyond color.
- **Star rating** — native radio buttons in a `<fieldset>`/`<legend>`, styled visually as stars; do not build from clickable SVGs without full ARIA.
- **Password show/hide** — a `<button>` with `aria-pressed`, its `aria-label` toggling "Show password"/"Hide password". Never disable paste in password fields.

## Combobox / autocomplete pattern

A combobox is a text input with an associated popup (usually a listbox) that helps set the value — either editable (type anything, popup filters suggestions) or select-only (a styled `<select>` replacement). Prefer a design system component; if you build one, take the interaction and keyboard model from the W3C APG Combobox pattern's prose (not its code examples — see aria.md, "Using the ARIA Authoring Practices Guide") and implement it like this:

```html
<label for="city">City</label>
<input id="city" role="combobox" type="text"
  aria-expanded="false" aria-controls="city-listbox" aria-autocomplete="list" autocomplete="off">
<ul id="city-listbox" role="listbox" hidden>
  <li role="option" id="city-1">Austin</li>
</ul>
<div aria-live="polite" class="visually-hidden" id="city-status"></div>
```

Key requirements: link input to popup with `aria-controls` (not `aria-owns`); toggle `aria-expanded` as the popup opens/closes; keep DOM focus on the input and track the highlighted option with `aria-activedescendant` (see keyboard.md); Arrow Down opens and moves to the first option; Escape closes without changing the value; Enter accepts the highlighted option; a live region announces the result count; set `autocomplete="off"` so browser autofill does not conflict.

## File uploads

Label the input, describe accepted formats and size limits via `aria-describedby`, and announce upload progress through a live region. Show the selected filename and offer a way to remove or change it. If you style a custom upload button, make sure it still triggers the native input.

## Multi-step forms

- A progress indicator with `aria-current="step"` on the current step.
- Each step has a heading naming the step; move focus to that heading when the step changes.
- A Back button (do not rely on browser back); data persists across steps; validate per step, not only at the end.

## Accessible authentication and redundant entry

- **Accessible Authentication (WCAG 3.3.8 AA).** Do not force a cognitive function test (memorizing a password, transcribing a code, solving a puzzle) without an alternative. Never block paste; support password managers via correct `autocomplete` tokens; provide a show/hide toggle; allow paste into verification-code fields and use `autocomplete="one-time-code"`; offer alternatives such as passkeys/WebAuthn, biometrics, OAuth, or email magic links. A CAPTCHA is a cognitive test — provide an alternative.
- **Redundant Entry (WCAG 3.3.7 A).** In a multi-step process, auto-populate or offer for selection any information the user already entered ("Same as shipping"); do not make them re-enter it, and persist data across back-and-forth navigation.

## Disabled vs read-only

```html
<input type="text" disabled value="Cannot change this">   <!-- excluded from tab order AND submission -->
<input type="text" readonly value="Will be submitted">     <!-- in tab order, IS submitted -->
```

A native `disabled` control leaves the tab order and is not submitted; a `readonly` one stays focusable and is submitted. If a field is only conditionally unavailable, consider `aria-disabled="true"` with custom handling so AT users can still find it (native `disabled` removes it from the tab order entirely).

A disabled control also cannot carry a tooltip explaining *why* it is disabled: a tooltip must be revealed by focusing or hovering its trigger, and a disabled element takes neither focus nor (reliably) hover, so a keyboard or screen reader user never sees the explanation. Options, best last: keep the control enabled so no explanation is needed; put the reason in plain visible text near the control; or, if a tooltip is unavoidable, attach it to a separate enabled element. The same trap applies to any disabled trigger, not just form fields.

## Validation checklist

1. Does every input have a programmatically associated label?
2. Are required fields marked with `required` and a non-color indicator?
3. Do error messages name the specific problem and how to fix it?
4. Are errors linked via `aria-describedby`, with `aria-invalid="true"` on the field?
5. Does focus move to an error summary or the first invalid field on submit?
6. Are related inputs grouped with `<fieldset>` and `<legend>`?
7. Do identity/payment inputs carry the right `autocomplete` tokens?
8. Can the whole form be completed by keyboard alone?
9. Are password show/hide toggles real buttons with `aria-pressed`, and is paste never blocked?
10. Are file-upload constraints described and status announced?
11. In multi-step forms, does focus move to each step heading?
12. Are custom controls (toggles, ratings, comboboxes) built with proper ARIA, or replaced by a design system component?
13. Is the submit control a `<button type="submit">` (not a link or `<div>`)?
14. Is information the user already entered auto-populated rather than re-requested (3.3.7)?

## Common mistakes to catch

- `placeholder` used as the only label.
- Error messages not associated via `aria-describedby`, or missing `aria-invalid`.
- Radio/checkbox groups with no `<fieldset>`/`<legend>`.
- Custom inputs that lose native keyboard behavior.
- A submit "button" that is a `<div>` or `<a>`.
- No focus management on validation errors, so the user never learns they exist.
- Missing `autocomplete` on identity/payment fields.
- Required status shown only by asterisk color.
- Validation on every keystroke creating screen-reader noise.
- Paste disabled in password or verification-code fields (3.3.8 failure).
- A tooltip on a disabled control, so its explanation can never be revealed by keyboard or AT.
