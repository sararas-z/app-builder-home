# Rosetta YAML Format

> **Source / attribution:** Adapted from the official Zendesk i18n plugin
> (`zendesk/claude-code-marketplace` → `plugins/i18n/shared/rosetta-yaml-format.md`)
> and the Zendesk Product Globalization documentation:
> - [What is Rosetta and what is the Rosetta YAML format?](https://zendeskdev.zendesk.com/hc/en-us/articles/6825915548826)
> - [YAML cheat sheet (field parameters)](https://zendeskdev.zendesk.com/hc/en-us/articles/6826023810202)
> - [What validations does Rosetta perform?](https://zendeskdev.zendesk.com/hc/en-us/articles/9829379662746)

A valid Rosetta translation YAML file has three top-level sections:

```yaml
title: "Service Name"
packages:
  - unique_package_name

parts:
  - translation:
      key: "txt.feature.label"
      title: "Label for the feature toggle button in the admin settings panel."
      value: "Feature"
      screenshot: "https://drive.google.com/open?id=..."
```

## Required top-level fields

- `title` — Human-readable title for the YAML file, describing the service or feature area.
- `packages` — Array of one or more package names these strings belong to. **Never** name a package `default`.
- `parts` — Array of `translation` objects containing the strings.

## Translation field parameters

Each entry under `parts` is a `translation` object:

| Field | Required | Description |
| ----- | -------- | ----------- |
| `key` | **Yes** | Unique string identifier. **Never reuse keys**, even for obsoleted strings. See the strict key rules below. |
| `title` | **Yes** | Context description for translators. Explain where/how the string is used, product names, pluralization notes, character limits `[LENGTH!][MAX. 30 Characters]`, and accessibility strings `[A11Y]`. |
| `value` | **Yes** | The English string as it appears in the product. Use named placeholders (e.g. `{{name}}`). Avoid HTML. Provide plural sibling keys for pluralized strings. |
| `screenshot` | **Yes\*** | URL showing the string in context. Required unless `hidden: true` or `[A11Y]` is set in `title`. |
| `packages` | No | Additional package(s) beyond the file-level packages. |
| `obsolete` | No | Date (`YYYY-MM-DD`) after which the string is excluded from translation packages. |
| `hidden` | No | Boolean `true` for strings that don't need translation — URLs, non-localized product/plan names. When `hidden: true`, `screenshot` is not required. |
| `wip` | No | Boolean `true` for work-in-progress strings not yet ready for translation. |

> `js` is deprecated — do not use for new strings.

## Strict rules the CI validator enforces (`zendesk_i18n_dev_tools`)

These are the make-or-break rules. Violating any of them causes String Sweep CI to fail:

1. **Indentation:** the **fields under** each `- translation:` (`key`, `title`, `value`, …) **must be indented exactly 6 spaces.** In the canonical layout the `- translation:` list item sits at 2 spaces under `parts:` and its child fields at 6 — as in the example above. Wrong field indentation makes the string silently ignored.
2. **Key charset:** the validator allows only **letters, numbers, underscore (`_`), dot (`.`), and colon (`:`)**. It **must not end in a dot.** (The public cheat sheet also lists `-`/`/`, but the validator is stricter — stick to `snake_case`, dots, and colons to be safe.)
3. **No duplicate keys** anywhere (keys are globally unique across all of Zendesk — Rosetta aggregates every repo).
4. **No node/leaf collisions:** if `txt.ticket.field` exists, `txt.ticket.field.name` is illegal. Use `txt.ticket.field_name` instead.
5. **`title` and `value` must be strings**; non-ASCII characters only from an allow-list. Avoid non-ASCII in English source strings.
6. **No BOM character** and no YAML syntax errors.
7. `packages` = array of strings (no `default`); `parts` = array.
8. `obsolete` must be a valid ISO-8601 date; `hidden` / `wip` / `js` must be booleans.

## Placeholder / interpolation rules

- When a string has **more than one** dynamic value, placeholders **must be named** — word order changes across languages. Good: `"{{agent}} assigned ticket #{{ticket_id}} to {{assignee}}."` Bad: positional `%@ ... %@`.
- Never build sentences by concatenating strings. Put the variable **inside** the string via a named placeholder.
- Validator-recognized placeholder styles: `{{…}}`, `%{…}`, `#{{ticket_id}}`, `%@`, `%1$d`.

## Pluralization

Pluralized strings need **six sibling keys** sharing a base, with these exact suffixes:
`.zero`, `.one`, `.two`, `.few`, `.many`, `.other`. The base key itself is never used alone.

```yaml
  - translation:
      key: "txt.example.requests.zero"
      title: "Label for the number of requests, when there are 0 requests."
      value: "%d requests"
  - translation:
      key: "txt.example.requests.one"
      title: "Label for the number of requests, when there is 1 request."
      value: "%d request"
  # ...two, few, many, other
```

## URL extraction

Extract URLs into their own `hidden: true` key and composite them back with interpolation — never inline a raw `<a href>` (the `target` attribute is stripped in production, and Rosetta localizes standalone URLs).

```yaml
  - translation:
      key: "txt.example.docs_link"
      title: "Sentence with a link. See txt.example.docs_link_text for {{link_content}}."
      value: "Read the {{link_content}} for details."
  - translation:
      key: "txt.example.docs_link_url"
      title: "URL for the documentation link."
      value: "https://support.zendesk.com/hc/en-us/articles/000"
      hidden: true
  - translation:
      key: "txt.example.docs_link_text"
      title: "Link text (noun phrase) for the documentation link."
      value: "documentation"
```

## Screenshot exemptions

`screenshot` is required for all strings **except**:
- `hidden: true` strings (URLs, non-localized names) — not sent for translation.
- Strings with `[A11Y]` in the `title` — accessibility readout strings have no visible UI.

## Where the file lives

This skill writes it to `i18n/en-us.yml`. The exact folder can vary by team (some repos use `config/locales/translations/`), so a developer may relocate the file — but always generate it under `i18n/` for a consistent handoff. The repo is then added to the String Sweep and `@zendesk/localization` is set as CODEOWNER of the YAML.
