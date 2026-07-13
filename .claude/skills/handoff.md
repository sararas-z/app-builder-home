---
name: handoff
description: Package a finished prototype for developer handoff — reads the real code to generate a tailored IMPLEMENTATION.md, bumps to v1.0.0, builds, and pushes the final version. The last step before engineers pick it up. Replaces the old finalize-handoff.sh script.
---

# Handoff — Package the Prototype for Developers

You are helping a **designer** (not an engineer) hand a finished Employee Service prototype off to the
engineering team. This is the **last step** — the prototype is done, tested, and ready for developers to
implement in production. This skill produces the handoff package and pushes the v1.0.0 version.

Unlike the old `finalize-handoff.sh` script (which wrote a generic IMPLEMENTATION.md full of
`[fill this in]` placeholders and ran an assumption-based compliance check), you **read the actual
prototype code** and generate a guide tailored to *this* prototype. The pre-handoff quality gates are now
separate, human-judgment skills — you point the designer to them rather than running a blind script.

## Before you package: confirm the pre-handoff skills have run

The handoff package assumes the prototype is production-shaped. These are **separate skills** the designer
runs first (don't run them for them — just confirm/remind):

- **`/repo-check`** — does the prototype match the real target repo (deps, versions, component APIs, data
  shapes)? This replaces the old `check-production-compliance.sh` and `check-flora.sh` — do **not** look
  for or run those scripts; they're gone.
- **`/localize`** — user-facing strings prepared for translation (`i18n/en-us.yml`).
- **`/a11y-check`** — designated components reviewed + fixed for WCAG 2.2 AA.

Ask: "Have you run `/repo-check`, `/localize`, and `/a11y-check`? If not, do those first — they're the
quality gates, and `/handoff` assumes they're done." If the designer wants to proceed anyway, note in the
summary which gates were skipped.

## Process

### 1. Confirm readiness
Verify you're in a prototype root (has `package.json`, is a git repo). Confirm the prototype is actually
done and the pre-handoff skills have run (above). If not ready, stop and point them to what's missing.

### 2. Read the prototype, then generate a tailored IMPLEMENTATION.md
This is the heart of the skill. **Read the real code** — the components under `src/`, the data/types, the
Garden components actually imported, the mock data — and write an `IMPLEMENTATION.md` that reflects what's
truly there. Fill in, from the code (never leave `[placeholder]` text):

- **What to extract** — the real component files and what each does.
- **Component reference** — actual prop interfaces (copy the real TypeScript), key behaviors, the Garden
  components genuinely used.
- **Backend integration** — the real data shape from `.claude/target-context.md` if present (the ITAM
  custom-object model, real GraphQL queries like `itamAsset` / `itamAssetFieldsUnpaginated`). Tell the
  engineer exactly which mock to swap for which real query so props already line up.
- **What's prototype-only** — mock data, fake routing, template shell.
- **Testing checklist** — tailored to the components present.

If `.claude/target-context.md` exists, treat it as the source of truth for versions + data shapes and
reference it. Do **not** reference `CODE_REVIEW.md` — that was the old compliance script's output and no
longer exists.

### 3. Bump to v1.0.0
Set `package.json` version to `1.0.0` (the official handoff version) and add a `CHANGELOG.md` entry dated
today describing the handoff. Keep the existing changelog history.

### 4. Build the production bundle
Run the prototype's production build (`npm run build`) to confirm it compiles. If the build fails, stop
and report the error — don't push a broken handoff.

### 5. Commit, then ASK before pushing
Commit the handoff package locally (IMPLEMENTATION.md, version bump, changelog, build). Then **ask before
pushing** — per the design-kit convention. On yes, `git push`. On no, leave it committed locally.

### 6. Summarize the handoff
Give the designer a clean summary: repo URL, live demo URL (if published), the docs generated, which
pre-handoff gates ran vs were skipped, and suggested next steps (share repo + demo, schedule the handoff
meeting). You may offer a short handoff message they can paste to the eng team.

## Git

Commit locally; **ask before pushing**. Never touch version numbers beyond the intentional v1.0.0 handoff
bump this skill performs.

## Key points

- **Read real code, don't templatize** — IMPLEMENTATION.md must reflect this prototype, no placeholders.
- **No legacy scripts** — never run/reference `check-production-compliance.sh`, `check-flora.sh`, or
  `CODE_REVIEW.md`. Quality gates are `/repo-check`, `/localize`, `/a11y-check`.
- **Confirm gates first** — remind the designer to run them; note any skipped in the summary.
- **Don't push a broken build** — build must pass before commit.
- **Commit, then ask to push** — never push without confirmation.

## Example interaction

```
User: /handoff
You: "Ready to package this for the engineers. Quick check first — have you run /repo-check, /localize,
      and /a11y-check? Those are the quality gates and /handoff assumes they're done."
User: "Yep, all three."
You: [reads src/ components + .claude/target-context.md]
     "Generating IMPLEMENTATION.md from the actual code — AssetTable + AssetFilterBar, real prop types,
      and the custom-object data model so engineers know to swap the mock for itamAssetFieldsUnpaginated.
      Bumping to v1.0.0 and running the production build…"
     [build passes, commits locally]
     "Handoff package ready and committed:
        • IMPLEMENTATION.md (tailored to this prototype)
        • v1.0.0 + CHANGELOG entry
        • production build ✅
      Want me to push it to GitHub?"
```

Start by confirming the prototype is done and the pre-handoff skills (/repo-check, /localize, /a11y-check)
have run!
