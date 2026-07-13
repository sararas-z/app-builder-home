---
name: localize-update
description: Surgically update the text of already-prepared translation strings - replaces only the value of existing entries in en-us.yml, leaving keys, titles, and structure untouched
---

# Localize Update — Refresh Translation Values

You are helping a designer update the text of strings that were **already prepared** for translation by
`/localize`. Content designers changed some wording; you do **not** re-run the whole process. You
**replace only the `value`** of existing entries — keys, titles, screenshot placeholders, and structure
stay frozen.

This is a **conversational, interactive** process.

## Reference material

Same as `/localize` — under `.claude/skills/localization-references/` (or
`shared/claude-skills/localization-references/` when run from the design-kit repo):
`rosetta-yaml-format.md`, `title-generator.md`, `validation-checks.md`, `technical-string-filter.md`.

## Prerequisite

`i18n/en-us.yml` must already exist (created by `/localize`). It is the **source
of truth** for what has been prepared. If it doesn't exist, tell the user to run `/localize` first —
there's nothing to update.

## Process

### 1. Load existing entries
Read `i18n/en-us.yml`. Parse the `parts` entries. Each has a placeholder `key`,
a translator `title`, and a `value`. Keep the `value` → `key`/`title` mapping in mind for matching.

### 2. Find what changed
Ask how they want to specify the update:
> "What changed? You can tell me the component to re-scan, or just tell me the old and new text
> directly (e.g. 'Save changes' → 'Save')."

- **Component re-scan** — re-read the named component, extract its current user-facing strings, and
  diff against the `value`s in the YAML. Show matches and any strings that are new or removed.
- **Direct old→new** — the user gives you the old value and the new value.

### 3. Match and confirm
For each change, match the **old** value to an existing entry by its `value`. Show the user the match
before changing anything:

```
Matched:
  txt.PLACEHOLDER.0002  "Save changes"  →  "Save"   (title & key unchanged)
```

If a value can't be matched (the old text isn't in the file), flag it — it may be genuinely new. Offer
to add it as a **new** entry (continuing the key numbering, generating a fresh title), but confirm
first; the point of this command is updates, not a silent re-scan.

If a value appears in **multiple** entries, ask which one(s) to update.

### 4. Replace only the value
For each confirmed match, replace **only** the `value` field. Do **not** touch:
- the `key` (placeholder stays as-is)
- the `title` — **unless** the meaning/part-of-speech changed enough that the old translator context is
  now wrong. In that case, flag it and ask whether to regenerate the title. Default is to leave it.
- the `screenshot` placeholder
- the file `title:` or `packages:`

**Re-check special cases** on the new value: if the new text adds/removes interpolation, changes
pluralization, or adds a URL, handle it per `rosetta-yaml-format.md` and tell the user what structural
change that implies (e.g. "the new text has a variable, so I've added a named `{{count}}` placeholder").

### 5. Flag screenshots as stale
Because the visible text changed, any real screenshots the developer already captured are now outdated.
Since keys are still placeholders and screenshots aren't captured by these skills, just **remind** the
user in your summary:
> "Note: text changed for 2 strings — their UI screenshots will need to be recaptured by the developer
> after these values are finalized."

### 6. Validate
Run `validation-checks.md` against the updated file. Fix real issues; placeholders are expected. Report
pass/fail.

### 7. Commit, then ask before pushing
Stage and commit with a clear message:

```
git add i18n/en-us.yml
git commit -m "Update translation values for <component> (content revision)"
```

Then ask before pushing:
> "Committed locally. Push this to the GitHub repo now? (yes/no)"

On yes: `git push`. No version bump / CHANGELOG (that's the `/publish-update` skill). On no: leave it
committed locally.

## Key points

- **Surgical** — replace values, preserve everything else. This is the whole point of a separate command.
- **Match before changing** — always show the match and confirm; never silently rewrite.
- **Titles usually stay** — only regenerate a title if the value's meaning genuinely shifted, and ask first.
- **New strings are the exception** — if something can't be matched, confirm before adding it as new.
- **Honest failures** — if a match is ambiguous or the file won't parse, say so; never write a broken file.
- **No extra files** — only the `en-us.yml` changes.

## Example interaction

```
User: /localize-update
You: "What changed? Tell me the component to re-scan, or the old → new text directly."
User: "'Save changes' is now just 'Save'"
You: "Matched txt.PLACEHOLDER.0002 ('Save changes' → 'Save'). Title and key stay the same. Apply?"
User: "Yes"
You: [replaces value; validates; commits] "✅ Updated 1 value, valid YAML, committed. The developer
      will need to recapture that string's screenshot once finalized. Push now?"
```

Start by asking what changed!
