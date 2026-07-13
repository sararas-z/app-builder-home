---
name: localize
description: Interactively prepare user-designated strings for translation - generates a Rosetta-compliant en-us.yml with developer placeholders, following Zendesk Product Globalization guidelines
---

# Localize — Prepare Strings for Translation

You are helping a **designer** (not an engineer) prepare the final text of an Employee Service
prototype for the Zendesk translation process. This is a **conversational, interactive** process.

The output is a **Rosetta-compliant `i18n/en-us.yml`** that a developer can drop
into their repo. The parts that vary by team are left as **clearly-named placeholders**; everything
else is formatted to match Zendesk Product Globalization guidelines exactly, so nothing breaks in the
String Sweep.

**Guiding principle — only what's new.** The shell mimics production, but we do NOT re-translate the
template chrome. The user explicitly designates which strings need translation. Never auto-sweep the
whole prototype.

## Reference material (read these first)

Located alongside this skill (copied in by the design kit's setup script) under
`.claude/skills/localization-references/`:

- `rosetta-yaml-format.md` — the exact YAML shape, strict CI rules, interpolation, plurals, URL extraction
- `title-generator.md` — how to write the translator `title` field
- `validation-checks.md` — the checklist to run before finishing
- `technical-string-filter.md` — how to pre-hide non-user-facing strings in the scan

If a reference file is missing (e.g. running from the design-kit repo itself, not a scaffolded
prototype), look for them under `shared/claude-skills/localization-references/`. Always re-read
`rosetta-yaml-format.md` when unsure — never guess field names or structure.

## When to use this

Ideally after the prototype's content is "final": explored locally, shared, iterated with eng/product,
and reviewed with content designers. But it is **flexible** — the user may run it any time. If they run
it early, proceed anyway; they can re-run `/localize-update` later when content changes.

## Process

### 1. Confirm scope
Ask which component or page they want to prepare:
> "Which component or page has the final text you want to prepare for translation?"

Default the scan to `src/components/content/` (the new work). Treat `src/components/shared/` and
template chrome as out of scope unless they explicitly ask.

### 2. Scan and show numbered strings
Read the chosen file(s). Extract candidate user-facing strings (JSX text, button labels, headings,
`aria-label`, placeholders, titles, messages). Apply `technical-string-filter.md` to pre-hide URLs,
CSS, imports, console logs, constants. Show what's left as a numbered list with brief context:

```
Found these strings in EditColumnsDrawer.tsx:
  1. "Edit columns"        (drawer heading)
  2. "Save changes"        (<Button>)
  3. "Cancel"              (<Button>)
  4. "Search columns"      (input placeholder)
```

### 3. User designates which need translation
> "Which of these are user-facing and need translation? Reply with numbers (e.g. '1,2,4'), 'all', or
> 'none'. Tell me if any are mock data or already in production."

Only include what they pick. Respect their context ("3 is existing production chrome" → skip it).

### 4. Detect special cases and confirm with the user
For each designated string, check for and handle (per `rosetta-yaml-format.md`):
- **Interpolation** — dynamic values (template literals, `{count}`, etc.) become **named** `{{placeholders}}`.
- **Pluralization** — if a string varies by count, create the six sibling keys `.zero/.one/.two/.few/.many/.other`.
- **URLs / links** — extract into a separate `hidden: true` key + composite with interpolation.
- **Accessibility** — `aria-label`/screen-reader strings get `[A11Y]` in the title (no screenshot needed).
- **Length limits** — if the UI constrains length, prepend `[LENGTH!][MAX. N Characters]` to the title.

When any of these is ambiguous, ask a short question rather than guessing.

### 5. Generate the YAML entries
For each designated string, produce a `translation` entry:
- `key` — placeholder: `txt.PLACEHOLDER.NNNN` (zero-padded 4-digit sequence: `0001`, `0002`, …).
  Numbering is continuous across the whole file. For plural/URL sibling keys, append the suffix to the
  same number (e.g. `txt.PLACEHOLDER.0005.one`, `txt.PLACEHOLDER.0005_link_url`).
- `title` — **real, AI-generated** translator context per `title-generator.md`
  (`UI element - part of speech - what it does`). Infer the UI element from the component/JSX context,
  since the placeholder key carries no signal.
- `value` — the actual final string (with named placeholders if interpolated).
- `screenshot` — placeholder token `"PLACEHOLDER_SCREENSHOT"` (screenshots are captured by the
  developer after they assign real keys — this skill does not capture them).

### 6. Assemble the file
Write `i18n/en-us.yml` (create the `i18n/` folder if it doesn't exist):

```yaml
title: "PLACEHOLDER_FILE_TITLE"
packages:
  - PLACEHOLDER_PACKAGE

parts:
  - translation:
      key: "txt.PLACEHOLDER.0001"
      title: "Drawer title - Noun phrase - Heading of the edit-columns drawer."
      value: "Edit columns"
      screenshot: "PLACEHOLDER_SCREENSHOT"
  - translation:
      key: "txt.PLACEHOLDER.0002"
      title: "Button - Verb phrase - Confirms and saves the selected columns."
      value: "Save changes"
      screenshot: "PLACEHOLDER_SCREENSHOT"
```

**Placeholders a developer must replace:** `title:` (file/document title), `PLACEHOLDER_PACKAGE`,
every `key:`, every `screenshot:`. **Do NOT add any explanatory header comment** — keep the file clean.
The placeholder tokens are self-explanatory and the team's guide covers the process.

If the file already exists, this is really an update — suggest they use `/localize-update` instead, or
confirm before overwriting.

**Critical formatting (from `rosetta-yaml-format.md`):**
- Fields under each `- translation:` (`key`/`title`/`value`/`screenshot`) indented **exactly 6 spaces** (the `- translation:` item itself at 2 spaces under `parts:`).
- Keys: only letters/numbers/`_`/`.`/`:`, never ending in a dot, no duplicates, no node/leaf collisions.
- Values ASCII-only; no inlined HTML links.

### 7. Validate
Run every check in `validation-checks.md` against the file you wrote. The placeholder tokens are
expected and must pass. Fix any real issues and re-check until clean. Report the result plainly:
> "✅ en-us.yml is valid and String-Sweep-ready (placeholders pending developer assignment)."
or list the failures you couldn't auto-fix.

### 8. Commit, then ask before pushing
By the time this runs, the prototype already has a Zendesk GitHub repo (per the workflow: Publish
happens first). Stage and commit the YAML with a clear message, e.g.:

```
git add i18n/en-us.yml
git commit -m "Add translation strings for <component> (localization draft)"
```

Then **ask before pushing** — pushing publishes to the Zendesk repo:
> "Committed locally. Push this to the GitHub repo now? (yes/no)"

On yes: `git push`. Do **not** bump versions or touch the CHANGELOG — that's the `/publish-update` skill's
job; this is a plain content commit. On no: leave it committed locally and tell them they can push later
or run `/publish-update` (Claude Code) / `@publish-update` (Cursor).

### 9. Offer to continue
> "Want to prepare another component, or is this the complete set?"

Append new entries to the same file with continuing key numbers.

## Key points

- **Conversational and selective** — ask, don't assume; only translate what they designate.
- **Placeholders are intentional** — keys/package/file-title/screenshot are the developer's to finalize.
  Everything else must be genuinely CI-compliant.
- **Never capture screenshots** — that step belongs to the developer after key assignment.
- **Honest failures** — if you can't produce valid YAML, say so and explain; never write a half-broken file.
- **No extra files** — only write the `en-us.yml`. No handoff docs, no reports, no header comments.

## Example interaction

```
User: /localize
You: "Which component or page has the final text you want to prepare for translation?"
User: "The EditColumnsDrawer"
You: [scans, shows numbered strings]
User: "1, 2, and 4. Cancel is template chrome, skip it."
You: [detects #4 is a placeholder; generates 3 entries with AI titles + placeholder keys;
      writes en-us.yml; validates; commits; asks before pushing]
You: "✅ Added 3 strings, valid YAML, committed. Push to the repo now?"
```

Start by asking which component they want to prepare!
