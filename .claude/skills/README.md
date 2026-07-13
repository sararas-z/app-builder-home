# Custom Claude Code Skills

These skills provide **interactive, conversational** helpers for the prototype workflow. They're the
canonical set maintained in the design kit (`shared/claude-skills/` + `shared/cursor-rules/`) and copied
into every prototype by `setup-here.sh`. Run them with `/name` in Claude Code or `@name` in Cursor.

## Available Skills

| Skill | What it does |
|-------|--------------|
| `/match-repo` | Grounds the prototype in the REAL target production repo — reads its live dependency versions + GraphQL data shapes and writes `.claude/target-context.md` so generated code matches. First step after Figma. |
| `/repo-check` | Verifies the prototype matches the target repo (versions, deps, component APIs, data shapes) before handoff. Replaced the old assumption-based compliance/Flora checks. |
| `/localize` · `/localize-update` | Interactively prepares user-designated strings for translation → `i18n/en-us.yml`. |
| `/a11y-explore` · `/a11y-check` | `/a11y-explore` advises on accessible component choices while exploring; `/a11y-check` reviews + fixes a component for WCAG 2.2 AA. |
| `/publish` | First-time publish — creates a private GitHub repo + live GitHub Pages link. |
| `/publish-update` | Ships a new version to the live site (version bump + CHANGELOG drafted from the diff). |
| `/handoff` | Packages the finished prototype for developers — generates a tailored IMPLEMENTATION.md from the real code, bumps v1.0.0, builds. |

## Why skills instead of scripts?

- **Conversational** — ask questions, explain context, work component by component.
- **Selective** — pick exactly what to change; distinguish mock data from production code.
- **Live + accurate** — `/match-repo` and `/repo-check` read the real target repo instead of relying on
  baked-in assumptions, so the generated code is realistically reusable by engineers.

## Usage

```
/match-repo        # Ground the prototype in the real target repo (do this first)
/repo-check        # Confirm the prototype matches the target before handoff
/localize          # Prepare strings for translation
/a11y-check        # Review + fix a component's accessibility
/publish           # Publish for the first time
/publish-update    # Ship a new version to the live site
/handoff           # Package for developer handoff
```

In Cursor, use the `@name` form (`@match-repo`, `@repo-check`, …). These are documented on the guide
website; this file is just a quick reference.
