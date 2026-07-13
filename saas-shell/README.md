# [Project Name] prototype

**Jira:** [TICKET-ID](https://zendesk.atlassian.net/browse/TICKET-ID)  
**Version:** 0.1.0  
**Status:** 🚧 In development  
**Accessibility:** TBD  
**Demo:** TBD (will be generated on publish)

---

## 📋 Overview

[Brief description of what this prototype demonstrates]

### Key features

- [Feature 1]
- [Feature 2]
- [Feature 3]
- 🌐 **Production-ready i18n** (Rosetta-compatible translations)
- ♿ **WCAG 2.1 AA accessible** (keyboard navigation, screen readers)
- 🎨 **Flora design system** integration

---

## 🚀 Quick start

### Prerequisites

- Node.js 18+ 
- npm 9+
- **Zendesk npm authentication** (first-time setup required)

### First-time setup: Authenticate with Zendesk npm registry

This template uses private Zendesk packages (`@zendesk-ui/*`, `@zendeskgarden/*`) from Artifactory.

**One-time setup:**

1. Add to your `~/.npmrc` file (or create if it doesn't exist):
```bash
@zendesk:registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/
@zendesk-ui:registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/
```

2. Authenticate with Artifactory (use your Zendesk LDAP credentials):
```bash
npm login --registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/ --scope=@zendesk
npm login --registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/ --scope=@zendesk-ui
```

You only need to do this once per machine.

### Installation

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open browser to http://localhost:5173
```

**Troubleshooting:** If `npm install` fails with authentication errors, verify your `~/.npmrc` has the registry configuration above and re-run the `npm login` commands.

### Build for production

```bash
npm run build
npm run preview  # Preview the production build
```

---

## 📁 Project structure

```
project-name/
├── src/
│   ├── components/
│   │   ├── content/              # Prototype-specific components
│   │   │   └── [Your components here]
│   │   └── shared/               # Shared UI components (header, sidebar)
│   ├── data/                     # Data layer
│   │   └── [Your data files]
│   ├── i18n/                     # ⭐ Internationalization
│   │   ├── en-us.yml             ← Rosetta-format translation keys
│   │   └── useTranslation.ts     ← Mock t() function (drop-in replacement)
│   ├── pages/                    # Page components
│   ├── App.tsx                   # Main app shell
│   └── main.tsx                  # Entry point
├── .claude/
│   └── skills/                   # Claude Code conversational skills (added by setup-here.sh)
│       ├── match-repo.md         ← Ground the prototype in the real target repo
│       ├── repo-check.md         ← Verify the prototype matches the target repo
│       ├── localize.md           ← Prepare strings for translation
│       ├── a11y-check.md         ← Review + fix accessibility
│       ├── publish.md            ← Publish (private repo + live link)
│       ├── publish-update.md     ← Ship a new version to the live site
│       └── handoff.md            ← Package for developer handoff
├── IMPLEMENTATION.md             ← FE integration guide (generated)
├── I18N_INTEGRATION.md           ← Translation integration guide (generated)
├── CHANGELOG.md                  ← Version history (generated)
└── README.md                     ← This file
```

---

## 🎯 What's included

### ✅ Ready to use

- [List your production-ready components]
- **🌐 `i18n/` — Production-ready translations**
  - All user-facing strings use translation keys
  - Rosetta-compatible YAML format
  - Drop-in `t()` function replacement
- **♿ Accessibility** — WCAG 2.1 AA compliant
  - Keyboard accessible
  - Screen reader support
  - ARIA labels throughout
- **🎨 Flora Design System** — All components use Flora tokens

### 🔄 Needs backend integration

- [List what needs to be replaced with real APIs]
- Replace mock data with GraphQL queries
- Implement persistence (currently in-memory only)
- **Translations** — Copy keys to Rosetta, swap `t()` function
- **Routing** — Replace hash navigation with React Router

**See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for complete integration guide.**  
**See [I18N_INTEGRATION.md](./I18N_INTEGRATION.md) for translation integration.**  
**Accessibility is handled via the `/a11y-check` and `/a11y-explore` skills (Claude Code) / `@a11y-check`, `@a11y-explore` (Cursor).**

---

## 🧩 Technology stack

- **Framework:** React 18.3.1
- **Language:** TypeScript 6.0.2
- **Build Tool:** Vite 8.1.0
- **UI Components:** Zendesk Garden v10 + Flora
- **Design System:** Zendesk Flora 1.11.1

---

## 📊 Data

### Mock data overview

[Describe your mock data: what entities, how many records, date ranges, etc.]

---

## 🧪 Testing the prototype

### Manual test scenarios

1. **Happy path:**
   - [Step 1]
   - [Step 2]
   - [Expected result]

2. **Edge case:**
   - [Step 1]
   - [Expected result]

3. **Keyboard navigation:**
   - Tab through all interactive elements
   - Use Enter/Space to activate buttons
   - Verify focus indicators visible

---

## 🤖 Claude Code Skills

This prototype includes interactive Claude Code skills for conversational development:

```
/match-repo        # Ground the prototype in the real target repo (first step after Figma)
/repo-check        # Verify the prototype matches the target repo before handoff
/localize          # Prepare strings for translation
/a11y-check        # Review + fix a component's accessibility
/publish           # Publish for the first time (private repo + live link)
/publish-update    # Ship a new version to the live site
/handoff           # Package for developer handoff
```

In Cursor, use the `@name` form. See `.claude/skills/README.md` for details.

---

## 📝 Documentation

- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** — Step-by-step integration guide for developers
- **[I18N_INTEGRATION.md](./I18N_INTEGRATION.md)** — Translation key integration for localization team
- **Accessibility** — Handled via the `/a11y-check` and `/a11y-explore` skills (Claude Code) / `@a11y-check`, `@a11y-explore` (Cursor); targets WCAG 2.2 AA
- **Target-repo compliance** — Run `/match-repo` then `/repo-check` (Claude Code) / `@match-repo`, `@repo-check` (Cursor) to verify the prototype matches the real production repo
- **[CHANGELOG.md](./CHANGELOG.md)** — Version history and changes

---

## 🔗 Links

- **Live Demo:** [Will be generated when published]
- **Repository:** [Will be generated when published]
- **Garden Components:** https://garden.zendesk.com/
- **Flora Design System:** https://garden.zendesk.com/design/color

---

## 📧 Questions?

- **Employee Service Design:** #employee-service-design
- **Design System:** #design-systems
- **Accessibility:** #accessibility

---

*Generated with [Claude Code](https://claude.ai/claude-code)*
