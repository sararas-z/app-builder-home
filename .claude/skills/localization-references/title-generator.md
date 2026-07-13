# Translator `title` Generator

> **Source / attribution:** Adapted from the official Zendesk i18n plugin
> (`zendesk/claude-code-marketplace` → `plugins/i18n/features/yaml-title-generator/SKILL.md`)
> and the [Title field guide](https://zendesk.atlassian.net/wiki/spaces/localization/pages/759335857).

Generate the `title` field for a Rosetta translation entry: a short context description that
gives translators the information they need. Translators have **no access to the product** — the
`title` and screenshot are all the context they get. The description is derived from the string's
`key` (which encodes its UI location) and its `value` (the English text).

**You (the model) write each title yourself.** Never write a script to generate titles — inferring
part of speech and UI element is a language task.

## Output shape

A single short phrase in the style: **`UI element - part of speech - what it does/describes`**

- Be brief — 1-2 sentences max. Translators want signal, not prose.
- Always state the **part of speech** of the `value` (noun, noun phrase, verb, verb phrase, adjective, acronym…).
- Include the **UI element** inferred from the `key` when possible (chart title, label, button, legend, tooltip…).
- Never echo the key or value verbatim as the whole output.
- Don't invent product behavior beyond what the key and value reasonably imply.

## Inferring the UI element from the key's leaf segment

| Key leaf | UI element |
| -------- | ---------- |
| `.title` | chart title / page title / section title |
| `.label`, `.legend` | UI label |
| `.description` | descriptive text |
| `.button`, `.cta`, `.action` | button |
| `.tooltip`, `.hint` | tooltip |
| `.placeholder` | input placeholder |
| `.error`, `.warning` | message |

> In this prototype workflow the keys are **placeholders** (`txt.PLACEHOLDER.0001`) and carry no UI
> signal. So infer the UI element from the **component and JSX context** where the string was found
> (a `<Button>` → button; a drawer heading → drawer title; `aria-label` → accessibility label) rather
> than from the key. When the element is genuinely ambiguous, use a generic label (e.g. `UI label`)
> rather than fabricating specifics.

## Examples

- **value** `Save changes` in a `<Button>` → `Button - Verb phrase - Confirms and saves the selected columns.`
- **value** `Edit columns` as a drawer heading → `Drawer title - Noun phrase - Heading of the edit-columns drawer.`
- **value** `Tickets by resolution trend (%)` as a chart heading → `Chart title - Noun phrase - Displays the percentage trend of ticket resolutions over time.`
- **value** `Escalated` as a status label → `UI label - Adjective - Describes a resolution state.`

## Special title tags (per the Title field guide)

- Prepend `[A11Y]` when the string is an accessibility/screen-reader string (`aria-label`, visually-hidden text). Implies no screenshot is needed.
- Prepend `[LENGTH!][MAX. N Characters]` when the UI enforces a character limit.
- If the value contains a **product name** that must not be localized, say so: e.g. `'Support' is a product name, do not localize.`
- For verb-or-noun ambiguous words (e.g. "Schedule"), state which it is.
