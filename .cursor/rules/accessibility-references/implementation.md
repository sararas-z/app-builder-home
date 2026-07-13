<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Implementing accessible code

This is the shared reference for writing an accessible code change. It is workflow-neutral — whether you write a whole component from a design or a surgical fix for one finding; this file is *how* you write it so it holds up: through the design system, and test-first.

## Coding

### Test-driven: write the check first

Every piece of code you (the agent) write ships with at least one test — a unit test, an end-to-end test, or both, whatever fits the behavior. There is no "too small to test" exception; if you wrote code, you write a test for it. And the test comes first: it is test-driven by default — write the test before the implementation, never after. The loop is the usual red-green-refactor, with accessibility as a first-class assertion rather than an afterthought:

1. **Red.** Before writing or changing the code, write a failing test that pins the behavior — including its accessibility contract: the accessible role and name are present, the control is reachable and operable by keyboard, required state and errors are exposed, focus moves where it should. Query the accessibility tree (e.g. `getByRole`), not the DOM structure. If the project already wires axe-core into its tests (via jest-axe, an `@axe-core/*` integration, or a Cypress/Playwright plugin), add an axe assertion too — but it is a complement, not the test: axe-core catches only a fraction of real barriers, so the role/name/state and keyboard assertions carry the weight. Run it; watch it fail.
2. **Green.** Write the minimum implementation — working down the "design system first" ladder below — to make the test pass.
3. **Refactor.** Clean up against the concern-coverage list with the test holding the behavior steady.

Use whatever test framework the project already uses — Zendesk standardizes on axe-core as the automated baseline, not on a runner, so Cypress, Playwright, and jest + Testing Library are all common. Don't assume a particular tool is installed — detect what the repo has and match it. If the project has no test setup at all, say so and write the tests in the most idiomatic choice for the stack rather than skipping them. Querying by role and name is also the cheapest way to keep yourself honest: a control your test can't find by its accessible name is one AT can't find either.

### Detect whether a design system is present

Before the two sections below, apply the presence gate in foundations.md ("Design system first") — read the deps to see whether the code is on `@zendesk-ui/*` (Flora), `@zendeskgarden/*` (Garden v8/v9), or no design system at all (static content HTML, a Markdown-to-HTML docs pipeline, an email template, a legacy or non-Zendesk surface). That single finding drives both what version to detect and where you enter the ladder; each section below states only its own half.

### Detect the version

If the gate found a design system, auto-detect its version rather than asking — the right API is often version-gated (e.g. `<Tooltip isLabel>` needs ≥ v9.13.0). The full version-resolution procedure and the minimum-version guidance live in design-system.md ("Design-system version guidance"); follow it. One rule this file owns for code-writing: never bundle a dependency bump into an accessibility change — if upgrading would unlock a better pattern, recommend it as a separate change.

If the gate found no design system, there's nothing to gate on — you won't need design-system.md. Skip straight to the ladder's no-design-system entry below. (The exception is when the change itself is *introducing* a design system to the surface: then it's exactly the reference for which component and version to reach for.)

### Design system first ladder

Walk the design-system-first ladder defined canonically in foundations.md ("Design system first, then semantic HTML") — stop at the first rung that fits. That statement governs judging and writing alike; this section is its code-writing application.

**Where you enter the ladder depends on the gate above.** If a design system is present, start at the top rungs (component, then container) as below. If none is, the top rungs don't exist: enter at semantic native HTML, reach for ARIA only to fill what HTML can't, and land the fix in the renderer/template or host theme rather than a design system prop. If a Zendesk product surface is shipping UI with no design system, note that as its own finding. The three points below apply only once you're on a design system:

- **At the design-system-component rung, check the pattern routing table in design-system.md first** — it maps the component you need to its worked, version-aware example.
- **Fix *through* the design system** rather than patching ARIA around a broken control, so the remediation rides on the accessible defaults the component already ships.
- **When the design system component itself has the gap** (see the ladder note in foundations.md, "Design system first"), fill it so the code is accessible now: first try the component's own props/API, and only if that can't reach the gap add the minimum custom markup/ARIA around it — the same last-resort rung, just reached because the component fell short rather than because you skipped it. Write it test-first like any change (below), keep the workaround minimal so it's easy to unwind, and flag the gap for a design system-level fix (raise it with the accessibility team) so it doesn't harden into permanent local ARIA.

## Closing step: Recommend manual validation testing

Your changes and/or additions were source-based, so they can't confirm an accessible *experience* — only manual testing by a person can (a runtime browser tool, where one was available, narrows that gap but doesn't close it). So close by recommending Zendesk's Minimum Required Manual Testing as the next step — in addition to this and any other agent work, never a replacement for it.
