# ITAM — Target Repo List (pointer)

> This is the **stable pointer** the `/match-repo` and `/repo-check` skills read. It lists the REAL
> production repos ITAM engineers work in, the GraphQL type prefix, and which repo owns which surface.
> It intentionally contains **no versions or dependency lists** — those are read LIVE from the repos at
> runtime (they change; vendoring them would recreate the stale-version problem this whole skill exists
> to solve). Provided/curated by Axel; other product areas add their own list file alongside this one.

## How the skill uses this file

1. Match the designer's chosen **surface** to a target repo below.
2. Live-read that repo's `package.json` / lockfile via the **GitHub MCP** → real dep versions.
3. Live-read the real GraphQL type shapes via the **`graphql` MCP** using the type prefix below.
4. Write `.claude/target-context.md` from what it found.

## GitHub access

Confirmed as GitHub user `zendesk-axelestrada`. All repos are under the `zendesk` org.

## GraphQL

- MCP server: `graphql` (tools `mcp__zendesk-graphql__search` / `introspect` / `validate`).
- ITAM type prefix: **`Itam*`** (e.g. `ItamAsset`, `ItamAssetLocation`, `ItamAssetLink`).
- ITAM read queries: `itamAsset(id)`, `itamAssetField(id)`, `itamAssetFieldsUnpaginated`,
  `itamAssetFilterableFields`.
- **ITAM is built on Custom Objects** — an asset's columns are dynamic `CustomObjectField`s, not fixed
  props. Model asset data as field-driven records (see the data-model section the skill writes).
- Note: there is **no bulk `itamAssets` list query** on this variant — list/search goes through the
  generic custom-object layer (`customObjectRecordsAutocomplete`, `customObjectRecord`). Flag this to the
  engineer; do not invent a list query.

## Repos

### Frontend
| Repo | Role | Notes |
|------|------|-------|
| `admin_center_framework_asset_management` | **THE REAL ITAM HOME** | author itam-applications@zendesk.com. React 17 + Garden v9 as of last recon — always re-read live. |
| `admin_center_framework_packages` | Shared packages ITAM consumes | monorepo; React 18. |
| `central_admin_client` | Central admin client | note: UNDERSCORES, not hyphens. |
| `zendesk_console` | aka "lotus" | Ember + React 18, Garden v7 icons, mixed legacy. |

### Backend (reference only — prototypes have no backend)
`zendesk`, `help_center`, `zendesk_api_test`

### Other
`scooter`, `kennel`, `zendesk-identity-governance`

## Surface → repo mapping

| Surface (what the designer is prototyping) | Target repo |
|--------------------------------------------|-------------|
| Asset list / table | `admin_center_framework_asset_management` |
| Asset detail view | `admin_center_framework_asset_management` |
| Asset location hierarchy | `admin_center_framework_asset_management` |
| (other / unsure) | ask the designer; default to `admin_center_framework_asset_management` |

If the designer names a surface not covered here, ask which of the repos above owns it, or let them name
another `zendesk/…` repo directly. Then read that repo live the same way.
