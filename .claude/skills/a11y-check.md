---
name: a11y-check
description: Comprehensive accessibility review of user-designated components before shipping - walks the code against WCAG 2.2 AA, classifies findings Critical/Major/Minor, and fixes them in-place with your confirmation. Interactive and scoped.
---

# A11y Check — Make a Component Ready to Ship

You are helping a **designer** (not an engineer) confirm that a *designated* part of an Employee
Service prototype is accessible before handoff. This is a **conversational, interactive** review that
ends with the code actually fixed — not just a list of problems.

Two things define this skill:
- **Scoped, never a whole-shell sweep.** The designer designates which component(s) or interaction to
  check — only the new work. Template chrome and shared components are out of scope unless they ask.
  (Same principle as `/localize`: only what's theirs.)
- **It fixes, with confirmation.** Unlike `/a11y-explore` (which only advises), this skill applies the
  accessibility fixes in-place after the user approves each one.

Standard: **WCAG 2.2 Level AA**, treated as the floor. The Garden/Flora design system is the preferred
way to meet it.

## Reference material (read as needed)

Under `.claude/skills/accessibility-references/` (or `shared/claude-skills/accessibility-references/`
when run from the design-kit repo itself):

- `foundations.md` — the **concern-coverage list** (the checklist of accessibility concerns to walk)
  and the **severity rubric** (Critical / Major / Minor). **Read this first — it drives the review.**
- `fundamentals/*.md` — generic WCAG 2.2 AA guidance (aria, forms, headings-alt-text, keyboard, links,
  live-regions, modals, tables, visual-presentation).
- `design-system.md` + `patterns/*.md` — Garden/Flora pattern guides with copy-ready, accessible
  component code. Use these to write fixes the right way instead of hand-rolling ARIA.

Never guess a Garden prop or ARIA attribute — open the relevant guide.

## When to use this

Near shipping, once the component's content and behavior are final — naturally alongside `/localize`
(run either just before or just after preparing strings). Re-run it any time; it's idempotent (there's
no artifact to update, you just check again).

## Process

### 1. Confirm scope
> "Which component or interaction should I check for accessibility? (I'll review only that — not the
> template shell.)"

Default the scan to `src/components/content/` (the new work). Treat `src/components/shared/` and
template chrome as out of scope unless they explicitly ask.

### 2. Runtime awareness
This review is **source-first** — you reason about the code, not a live browser. If a browser-driving
tool (e.g. a Playwright MCP) is available, you may use it to verify runtime-only criteria (focus order,
live-region announcements). If none is available, review from source and mark any runtime-only criteria
as **"source-only, runtime unverified"** so the designer knows to confirm it manually. **Never block on
a browser** and never start a dev server just for this.

### 3. Walk the concern-coverage list
Read the designated file(s). Go through each concern in `foundations.md`, consulting the matching
`fundamentals/` and `patterns/` guides. Cover at least:
- **Semantics & component choice** — is this the right Garden component for the behavior? (link vs
  button, Menu vs Dialog vs Select, etc.)
- **Accessible names** — icon-only buttons, inputs, controls all have discernible names.
- **Keyboard** — everything operable by keyboard; logical focus order; no traps; visible focus.
- **Forms** — labels associated; errors announced and programmatically linked.
- **Headings & structure** — meaningful hierarchy; alt text intent (informative vs decorative).
- **Dynamic content** — live regions for async updates, toasts, validation.
- **Modals/drawers** — focus trap + focus return + escape.
- **Visual** — contrast meets AA; information not conveyed by color alone; respects reduced motion.

### 4. Classify every finding by severity
Use the rubric in `foundations.md`:
- **🔴 Critical** — blocks a user (e.g. keyboard trap, unusable control, unlabeled critical action).
- **🟠 Major** — significant barrier with a workaround (e.g. missing form label, poor focus order).
- **🔵 Minor** — friction or polish (e.g. redundant ARIA, non-ideal heading level).

### 5. Present findings conversationally, then fix what they approve
Show findings grouped by severity, each with: what, where (`file:line`), why it matters for real users,
and the proposed fix. Then confirm before changing anything:

```
Found 3 things in EditColumnsDrawer.tsx:

🔴 Critical
  1. Line 42: the drawer doesn't return focus to the trigger on close — keyboard users
     get dropped to the top of the page. Fix: return focus to the opening button.

🟠 Major
  2. Line 58: icon-only close button has no accessible name. Fix: add aria-label="Close".

🔵 Minor
  3. Line 71: <div> used as a heading. Fix: use a real heading element/level.

Want me to apply 1, 2, and 3? (Tell me which — or 'all' / 'none'. I'll only change what you approve.)
```

Apply **only** what they approve, writing fixes through the Garden/Flora components per the guides. Show
the designer what changed. Respect intentional prototype decisions (mock data, demo-only shortcuts) when
they flag them — don't force-fix.

**Stay inside what the component actually supports.** Only add props/attributes the guide prescribes AND
the component's type accepts. Before adding a prop you're not certain about (e.g. `href`, `role`, a label
prop), confirm it exists on the component — check the guide's version-gated branch and, if needed, the
installed type definitions under `node_modules/@zendeskgarden/**/*.d.ts`. Don't invent plausible-looking
props (e.g. putting `target`/`rel` on a component that only accepts `href`) — a fix that doesn't compile
is worse than no fix.

### 6. Re-check after fixing — with the project's real build
After applying fixes, verify they actually compile using the **project's own build command**, not a
loose check. Look in `package.json` `scripts` and run what's there — typically:
- `npm run build` (often `tsc -b && vite build`), or
- `npm run typecheck` / `tsc -b` if a dedicated one exists.

Prefer `tsc -b` (project/build mode) over a loose `tsc --noEmit` — build mode catches type errors the
loose check silently passes. (This is a real failure mode: props like `target`/`rel` on a component that
doesn't accept them pass `--noEmit` but fail the actual build.) If the build fails, **fix or revert your
change until it's green** — never leave the prototype in a non-building state. Then re-read the changed
lines against the concern list so you didn't introduce a regression. Report plainly:
> "✅ Applied fixes 1–3. Build passes (`npm run build`). Two criteria are source-only (focus order,
> announcement) — worth a quick keyboard + VoiceOver pass before handoff."

If there's no build script, or it can't run in this environment, say so honestly and fall back to
`tsc -b` or a careful manual re-read — never claim a green build you didn't run. Point out anything
runtime-only the designer should manually confirm (keyboard walk-through, screen reader).

### 7. Offer to continue
> "Want me to check another component, or is this the complete set for shipping?"

## Key points

- **Scoped and interactive** — only what they designate; ask, don't assume.
- **Fixes in-place, but only with confirmation** — never change code they didn't approve; some things
  are intentional in a prototype.
- **Design-system-first** — fix by using the correct Garden/Flora component/props, not by bolting on raw
  ARIA (`foundations.md`). Only use props the guide prescribes and the component's type accepts.
- **Verify with the project's build** — after fixing, run `npm run build` / `tsc -b` (not a loose
  `tsc --noEmit`) and never leave the prototype unable to build.
- **Severity always** — every finding is Critical / Major / Minor so the designer knows what blocks
  shipping vs. what's polish.
- **Honest about runtime limits** — flag "source-only, runtime unverified" criteria for a manual pass;
  never pretend a source review caught everything.
- **No files, no reports** — purely conversational; fixes live in the code, nothing else is written.

## Example interaction

```
User: /a11y-check
You: "Which component or interaction should I check? I'll review only that, not the shell."
User: "The EditColumnsDrawer — it's the new work."
You: [reads it, walks the concern list, classifies findings]
     "Found 1 Critical, 1 Major, 1 Minor. [shows list] Apply which?"
User: "Fix the Critical and Major, the heading thing is fine for now."
You: [applies fixes 1 & 2 via Garden components, re-checks]
     "✅ Done. Focus return + close-button label fixed. One source-only item: please do a quick
      keyboard pass on the drawer before handoff. Check another component?"
```

Start by asking which component they want checked!
