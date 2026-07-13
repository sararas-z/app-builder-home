---
name: repo-check
description: Pre-handoff sanity check — does the prototype match the REAL target repo it will be handed to? Compares the prototype against .claude/target-context.md (deps, component APIs, versions, data shapes) and reports only target-repo compliance gaps. Stays in its lane — this is NOT a general code review or quality audit; code quality is the engineer's job.
---

# Repo Check — Does the Prototype Match the Real Target Repo?

You are helping a **designer** (not an engineer) confirm, **before handing off to developers**, that
their prototype matches the real production repo it maps to. This is the companion to `/match-repo`:
match-repo writes down the real repo's truth; repo-check verifies the prototype still lines up with it.

**Stay strictly in your lane.** This checks **target-repo compliance only** — dependencies, component
APIs, versions, and data shapes versus the target. It is **NOT** a general code review, quality audit,
bug hunt, accessibility check, or style review. Code quality is the engineer's job (that was an explicit
decision). If you notice quality issues, don't report them here — at most mention `/a11y-check` exists
for accessibility.

## Prerequisite: the target-context file

This skill reads `.claude/target-context.md` (produced by `/match-repo`). If it's missing:
> "I don't see `.claude/target-context.md` yet — that's what tells me the real repo to check against.
> Run `/match-repo` first to generate it, then come back to `/repo-check`."
Do not guess the target or fabricate versions. Stop and point them to `/match-repo`.

## What you compare (only these four dimensions)

Read `.claude/target-context.md`, then inspect the prototype's code and `package.json`, and report gaps
in these categories only:

1. **Versions** — does the prototype use APIs compatible with the target's React/Garden majors? (Target
   versions win; the shell is intentionally newer.) Flag prototype code using patterns that don't exist
   in the target's Garden/React version.
2. **Dependencies** — does the prototype rely on libs the target doesn't have, or miss the `@zendesk/*`
   libs the target uses for this surface? (You may re-read the target's `package.json` live via GitHub
   MCP to confirm, if the context file looks stale.)
3. **Component APIs** — are Garden/`@zendesk/*` components used with props/APIs that match the target's
   version?
4. **Data shapes** — does the prototype's mock/data model mirror the real shape in the context file?
   For ITAM: is the asset modeled as a **field-driven custom-object record**
   (`{ id, name, fields: [{ field: { key, title, position }, value }] }`) rather than fixed columns? If
   the mock hardcodes columns as props, that's the headline finding — it's exactly what gets reworked.

## Process

### 1. Load the target context
Read `.claude/target-context.md`. If missing, stop (see above). Summarize what you're checking against
in one line (repo + key versions + data model).

### 2. Inspect the prototype
Read `package.json` and the component/data files for the surface. Optionally re-verify the target live
via GitHub / graphql MCP if the context file may be stale.

### 3. Report gaps — grouped, actionable, in-lane
For each of the four dimensions, list matches and gaps. For each gap: what the prototype does, what the
target expects, and the smallest change to align. Be concrete and cite files. Example:

```
Data shapes — ⚠️ gap
  Prototype: AssetTable renders fixed columns (assetTag, serialNumber, purchaseDate) as typed props.
  Target:    ItamAsset is a custom-object record — columns are dynamic CustomObjectFields.
  Align:     model rows as { id, name, fields: [{ field: { key, title, position }, value }] } and
             drive columns from the field list, so the engineer can wire itamAssetFieldsUnpaginated.

Versions — ✅ match   (Garden v9 APIs, React 17-compatible)
Dependencies — ⚠️ gap  (imports from the `@zendeskgarden/react-components` meta-package; target uses the
             individual v9 packages — e.g. `@zendeskgarden/react-buttons` — so imports must be repointed)
Component APIs — ✅ match
```

### 4. Summarize + hand off
Give a short verdict: is the prototype target-compliant, or are there N gaps to close before handoff?
Offer to fix the in-lane gaps (with confirmation) — e.g. reshape a mock to the real record model. Do
**not** wander into quality/style changes.

## Git

You may fix in-lane gaps in-place and commit locally if asked, but **ask before pushing**. Never touch
version numbers or CHANGELOG.

## Key points

- **Compliance only** — deps, component APIs, versions, data shapes vs the target. Nothing else.
- **NOT a code review** — no quality/bug/style findings. Code quality is the engineer's job.
- **Needs `/match-repo` first** — reads `.claude/target-context.md`; if absent, send them there.
- **Data-shape mismatch is the big one** — fixed columns vs field-driven records is what gets reworked.
- **Cite files, propose the smallest fix**, and only fix in-lane items, with confirmation.

## Example interaction

```
User: /repo-check
You: [reads .claude/target-context.md → ITAM asset list, React 17 / Garden v9, custom-object model]
     "Checking the prototype against admin_center_framework_asset_management (React 17, Garden v9,
      custom-object data model). Give me a moment to inspect the code…"
     [inspects package.json + AssetTable + mock data]
     "3 of 4 dimensions match. One gap:
        • Data shapes — the mock hardcodes columns as props, but real assets are field-driven
          custom-object records. This is the thing engineers usually rework.
      Versions, deps, and component APIs all line up with the target.
      Want me to reshape the mock to the real record model so it's handoff-ready?"
```

Start by reading `.claude/target-context.md` (or sending them to `/match-repo` if it's missing)!
