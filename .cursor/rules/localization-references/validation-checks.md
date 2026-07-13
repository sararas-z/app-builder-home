# Rosetta YAML Validation Checks

> **Source / attribution:** Adapted from the official Zendesk i18n plugin
> (`zendesk/claude-code-marketplace` → `plugins/i18n/features/yaml-validation/checks.md`) and
> [What validations does Rosetta perform for English strings?](https://zendeskdev.zendesk.com/hc/en-us/articles/9829379662746).

Run every check below against the generated YAML before finishing. These mirror what the
`zendesk_i18n_dev_tools` gem enforces in String Sweep CI. Report each as pass/fail; fix and re-check
until clean. **Placeholder tokens are expected and must NOT be flagged** (see the note at the end).

## Structure

- **Top-level sections** — `title`, `packages`, `parts` all present.
- **Parts structure** — every entry under `parts` uses the `translation:` key.
- **Indentation** — the **fields under** each `- translation:` (`key`, `title`, `value`, …) are
  indented **exactly 6 spaces**. In the canonical layout the `- translation:` list item itself sits at
  2 spaces under `parts:`, and its child fields at 6 (this is what "translation strings use 6-space
  indentation" refers to). Wrong field indentation makes the string silently ignored by the sweep.

## Fields

- **Required fields** — every `translation` has `key`, `title`, `value`.
- **Key charset** — keys contain only letters, numbers, `_`, `.`, `:`; and do **not** end in a dot.
- **Duplicate keys** — no key appears twice in the file.
- **Node/leaf** — no key is a strict prefix of another (`txt.a.b` vs `txt.a.b.c` is illegal).
- **Screenshot presence** — `screenshot` present unless `hidden: true` or `title` contains `[A11Y]`.
  (In this workflow `screenshot` is the placeholder token `PLACEHOLDER_SCREENSHOT` — that satisfies presence.)
- **Obsolete date** — any `obsolete` value is a valid `YYYY-MM-DD` date.

## Content

- **ASCII values** — `value` and `title` avoid non-ASCII characters not on the allow-list.
- **Named placeholders** — when a `value` has more than one placeholder, they are named (`{{x}}`), not positional.
- **Placeholder consistency** — named placeholders match across pluralization sibling keys.
- **Pluralization keys** — pluralized strings use the exact suffixes `.zero/.one/.two/.few/.many/.other`.
- **No raw HTML links** — URLs are extracted into `hidden: true` keys, not inlined as `<a href>`.

## Deprecation

- **`js` field** — flag any use of `js:`; it must not be used for new strings.

## Placeholder-token allowance (prototype workflow)

This YAML is a **developer-ready draft**, not a finalized production file. The following placeholder
tokens are intentional and must pass validation unchanged:

- `title: "PLACEHOLDER_FILE_TITLE"` (file-level document title)
- `- PLACEHOLDER_PACKAGE` (package name)
- `key: "txt.PLACEHOLDER.NNNN"` (numeric placeholder keys)
- `screenshot: "PLACEHOLDER_SCREENSHOT"`

They are valid *structurally* (correct types, valid charset, unique) so the file parses and the shape
is CI-correct. The only things a developer must change before the real String Sweep are these tokens.
Everything else the skill produces (`value`, translator `title`, interpolation, plurals, URL extraction,
indentation) is final and must be genuinely compliant.
