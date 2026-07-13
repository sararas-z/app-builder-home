---
name: publish
description: Publish a prototype to Zendesk for the first time — creates a private GitHub repo, pushes the code, and sets up a live GitHub Pages demo link to share with the team. The first-time counterpart to /publish-update. Replaces the old publish-to-zendesk.sh script.
---

# Publish — Share a Prototype with the Team

You are helping a **designer** (not an engineer) publish their Employee Service prototype to Zendesk for
the **first time**. This creates a private GitHub repo (only Zendesk employees can see it), pushes the
code, and sets up a live GitHub Pages demo link. Use `/publish-update` for every version after this one.

This skill wraps deterministic `git` / `gh` infrastructure steps in a guided flow. The commands below are
exact — run them as written; don't improvise the CI workflow or the npm auth setup.

## Push is the intent here

This skill's purpose is to create a remote repo and push to it. Confirm the repo name once with the
designer, then proceed with creation + push — the normal "ask before pushing" caution is satisfied by
that single confirmation.

## Prerequisites

- **GitHub CLI** (`gh`) installed and authenticated (`gh auth status`). If not, tell the designer:
  `brew install gh` then `gh auth login`.
- A prototype in the current directory. If it's not a git repo yet, initialize it (`git init`, add,
  initial commit) before proceeding.

## Process

### 1. Detect the template type
Determine whether this is an `itam` or `saas` prototype (check `src/App.tsx` and `package.json` for
`itam`/`ITAM` vs `saas`/`SaaS`). If ambiguous, ask the designer.

### 2. Gather repo details
Ask for:
- **Project name** (e.g. `column-visibility`) — lowercase it and replace non-alphanumerics with hyphens.
- **Short description** (e.g. "Column reordering for asset tables").
- **Jira ticket** (optional, e.g. `PDITSM-87`) — append to the description if given.

The repo name is `zendesk/{template}-{project-name}-prototype` (e.g.
`zendesk/itam-column-visibility-prototype`). Confirm the final name with the designer before creating.

### 3. Guard against an existing repo
Check `gh repo view "zendesk/{repo-name}"`. If it already exists, stop — the prototype is already
published; direct them to `/publish-update` for changes instead.

### 4. Create the private repo and push
```
gh repo create "zendesk/{repo-name}" --private --description "{description}" --source=. --remote=origin --push
```

### 5. Configure the npm auth secret (JFROG_TOKEN)
The build needs Zendesk's private npm registry. Read the token from `~/.npmrc` (the `_authToken` value)
and set it as a repo secret so GitHub Actions can install dependencies:
```
gh secret set JFROG_TOKEN --repo "zendesk/{repo-name}"   # value piped from ~/.npmrc _authToken
```
If `~/.npmrc` or the token is missing, warn that the build may fail without it, but continue.

### 6. Add the GitHub Pages deploy workflow
Create `.github/workflows/deploy.yml` with this exact content (it authenticates to the JFrog registry,
builds, and deploys to Pages):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: ["main"]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Configure npm authentication
        run: |
          echo "@zendesk:registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/" > ~/.npmrc
          echo "@zendesk-ui:registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/" >> ~/.npmrc
          echo "//zdrepo.jfrog.io/artifactory/api/npm/npm/:_authToken=\${{ secrets.JFROG_TOKEN }}" >> ~/.npmrc
          echo "//zdrepo.jfrog.io/zdrepo/api/npm/npm/:_authToken=\${{ secrets.JFROG_TOKEN }}" >> ~/.npmrc
          echo "registry=https://zdrepo.jfrog.io/artifactory/api/npm/npm/" >> ~/.npmrc
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

Also ensure a `.gitignore` exists (ignoring `node_modules/`, `dist/`, `.DS_Store`, logs, IDE dirs) —
create a sensible one if missing. Commit and push the workflow.

### 7. Enable GitHub Pages
```
gh api "repos/zendesk/{repo-name}/pages" -X POST --field build_type=workflow
```
(If it errors because Pages is already enabling, that's fine — it enables on first workflow run.)

### 8. Summarize
Give the designer the repo URL and the live Pages URL (fetch via
`gh api "repos/zendesk/{repo-name}/pages" --jq '.html_url'` if available). Note the site takes ~1–2 min
to build. Tell them: keep working locally, and use `/publish-update` to ship future changes.

## Git

Creating the remote + pushing is this skill's purpose. Confirm the repo name once, then proceed.

## Key points

- **First-time only** — if the repo already exists, send them to `/publish-update`.
- **Use the exact CI workflow + npm auth setup above** — don't improvise; the build depends on it.
- **Needs `gh` authenticated** — check first, guide install/login if missing.
- **Private repo** — Zendesk-employee visibility only.
- **Confirm the repo name once**, then create + push.

## Example interaction

```
User: /publish
You: "Let's publish this prototype. Detected an ITAM prototype. A few details:
      • Project name? (e.g. column-visibility)
      • Short description?
      • Jira ticket (optional)?"
User: "asset-grouping, 'Group assets by location', PDITSM-204"
You: "I'll create zendesk/itam-asset-grouping-prototype (private). Sound right?"
User: "Yes."
You: [gh repo create … --push; sets JFROG_TOKEN; adds deploy.yml; enables Pages]
     "🎉 Published!
        📦 Repo: https://github.com/zendesk/itam-asset-grouping-prototype
        🌐 Live: https://….pages.github.io/ (building now, ~2 min)
      Keep working locally — run /publish-update to ship your next version."
```

Start by checking `gh` is authenticated, then detect the template and gather the repo details!
