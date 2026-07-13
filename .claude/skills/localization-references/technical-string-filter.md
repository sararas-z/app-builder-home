# Technical-String Filter

> **Source / attribution:** Adapted from the official Zendesk i18n plugin
> (`zendesk/claude-code-marketplace` → `plugins/i18n/features/unextracted-strings/.../filter-*-technical-strings/SKILL.md`).

When scanning a component for candidate strings, **pre-hide non-user-facing strings** so the user only
sees real UI copy to designate. This is a first pass — the user always makes the final call.

## Core principle: end-user visibility

A string is user-facing **only** if a real user reads it in the UI: labels, headings, button text,
messages, toasts, form errors, placeholders, `alt` text, and ARIA text (`aria-label`,
`aria-description`, `aria-placeholder`, `aria-roledescription`). Strings only developers see are
technical. **When in doubt, keep it** and let the user decide.

## Always filter out (value-pattern)

| Category | Examples |
| -------- | -------- |
| Empty / whitespace | `""`, `" "`, `"\n"` |
| Punctuation / separators | `", "`, `" - "`, `" | "` |
| URLs | `http://…`, `https://…`, `mailto:…` |
| API / route paths | `/api/...`, `/v1/...`, `/users/:id` |
| Import / module paths | `./Foo`, `../bar`, `@/models/X`, `./styles.css` |
| Env vars | values from `process.env.*`, `import.meta.env.*` |
| CSS classes / selectors | `btn-primary`, `flex items-center` |
| Constants / codes | `SCREAMING_SNAKE_CASE` like `ERROR_404`, `STATUS_OK` |
| File extensions / MIME | `.tsx`, `application/json`, `image/png` |
| Regex-like | `^\d+$`, `[a-zA-Z]+` |
| Single characters | `"x"`, `"-"` |
| TS literal-type values | strings in `type X = 'a' | 'b'` |

## Always filter out (context)

- Args to `console.*`, `logger.*`, `debug()`, `trace()`, `invariant()`, `assert()`.
- `new Error(...)` / `throw new Error(...)` messages containing serialized payloads (`${JSON.stringify(...)}`).
- Args to `Array.prototype.join(...)`.
- URL/path construction: args to `fetch`, `axios.*`, `router.push/replace`, `navigate`, `.href`, `.src`,
  or assigned to identifiers like `apiUrl`, `BASE_URL`, `ROUTE_PATH`.
- Args to `import(...)`, `require(...)`.
- Anything inside test files (`*.test.*`, `*.spec.*`, `__tests__/`).

## Keep (user-facing)

Natural-language strings — multi-word phrases, questions, button/form labels, placeholders,
toast/error/success messages, `alt` text, and ARIA text attributes. Anything that reads like UI copy
(spaces, capitalization, punctuation) stays.

Also worth surfacing even if short: `Save`, `Cancel`, `OK`, `Copy`, `Close`, `Edit` — single-word
button labels ARE user-facing. Only filter single *characters*, not single *words*.

## Prototype-specific note

The shells intentionally mirror production chrome (Header, Sidebar, Nav) whose strings are **already in
production**. Treat strings coming from `src/components/shared/` (or clearly template chrome) as
**out of scope by default** and focus the scan on `src/components/content/` — the new work. If unsure
whether something is chrome vs. new, ask the user.
