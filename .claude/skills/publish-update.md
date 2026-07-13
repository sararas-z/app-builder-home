---
name: publish-update
description: Push a new version of an already-published prototype to its live site. Bumps the version (patch/minor/major), drafts a CHANGELOG entry from the actual git diff, commits, and updates the GitHub Pages demo. Use after /publish, whenever you've made changes worth sharing. Replaces the old push-update.sh script.
---

# Publish Update — Ship a New Version to the Live Site

You are helping a **designer** (not an engineer) push an update to a prototype they've **already
published** (via `/publish`). This bumps the version, records what changed, and updates the live GitHub
Pages demo so the team sees the latest work. It's the companion to `/publish`: publish creates the repo +
live link the first time; publish-update ships every version after that.

Unlike the old `push-update.sh` script (which made the designer type a one-line change summary by hand),
you **read the actual git diff** and draft the CHANGELOG entry for them — they just confirm or tweak it.

## Push is the intent here — the normal "ask before pushing" convention is adapted

Most design-kit skills commit locally and ask before pushing. This skill's entire *purpose* is to update
the live site, so pushing is expected. Still confirm once before you push (show the version + summary),
but don't treat pushing as off-limits — it's the whole point.

## Process

### 1. Confirm this is a published prototype
Verify you're in a prototype root (`package.json`, git repo) **with a remote configured** (`origin`). If
there's no remote, this prototype hasn't been published yet:
> "This prototype isn't published yet — run `/publish` first to create the repo and live link, then use
> `/publish-update` for future changes."

### 2. Handle uncommitted work
If there are uncommitted changes, that's normal — they're the update. Show `git status --short` and
confirm the designer wants to include them in this version.

### 3. Read the diff and pick the version bump
Read the current version from `package.json` and the actual changes (`git diff` / `git log` since the last
version tag or commit). Based on the change, **recommend** a semver bump and explain why:
- **patch** (x.x.+1) — bug fixes, small tweaks
- **minor** (x.+1.0) — new features, improvements
- **major** (+1.0.0) — big redesign, breaking changes

Let the designer override. Don't force them to know semver — recommend and explain.

### 4. Draft the CHANGELOG entry from the diff
This is the improvement over the old script: **read the diff and draft a concise, human-readable
CHANGELOG entry** describing what actually changed (grouped as Added / Changed / Fixed as appropriate).
Show it to the designer to confirm or edit — don't make them write it from scratch.

### 5. Apply version + CHANGELOG
Update `package.json` version and prepend the new entry to `CHANGELOG.md` (dated today), preserving
history. Create `CHANGELOG.md` if it doesn't exist.

### 6. Commit and push
Commit the changes (version bump + changelog + the update itself) with a clear message. Confirm the
version + summary with the designer, then `git push origin main`. The GitHub Pages workflow rebuilds the
live site automatically.

### 7. Summarize
Report the version transition (e.g. v1.1.0 → v1.2.0), the live site URL (fetch via `gh` if available),
and that the site is rebuilding (~2 min).

## Git

Pushing is the intended outcome — confirm once, then push. Only bump the version as part of this update;
don't make unrelated version changes.

## Key points

- **Read the diff, draft the CHANGELOG** — don't make the designer write the summary by hand.
- **Recommend the semver bump** with a reason; let them override.
- **Push is the point** — confirm once, then push (this skill exists to update the live site).
- **Needs `/publish` first** — if there's no remote, send them there.
- **Preserve CHANGELOG history** — prepend, never overwrite.

## Example interaction

```
User: /publish-update
You: [reads diff: added a bulk-select toolbar + fixed a sort bug]
     "Since you last shipped v1.1.0, I see a new bulk-select toolbar plus a sort-order fix.
      That's a new feature → I'd bump to v1.2.0 (minor). Draft CHANGELOG entry:

        ## [1.2.0] - 2026-07-13
        ### Added
        - Bulk-select toolbar for asset rows
        ### Fixed
        - Sort order resetting when filtering

      Look right, or want to tweak it?"
User: "Perfect."
You: [bumps package.json, updates CHANGELOG, commits]
     "Committed v1.2.0. Pushing to update the live site now…"
     [git push]
     "Done — v1.1.0 → v1.2.0 is live in ~2 min: https://…pages.github.io/"
```

Start by confirming the prototype is published (has a remote) and reading what changed!
