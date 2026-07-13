# SaaS Management template - version history

This document tracks version history and provides migration guidance for the SaaS Management shell template.

## Current version

**v1.0.0** - July 4, 2026

Initial release of the SaaS Management shell with the Applications product.

---

## Version history

### v1.0.0 - 2026-07-04

**Initial release**

First stable version of the SaaS Management shell template. The shell exposes
an **Applications** product in the Admin Center with two subnav views that the
template switches between in place.

#### Features
- ✅ Applications product with a "Key" nav icon and "Applications" subnav header
- ✅ **Overview** view — feature toggle, metric cards, and connected
  identity-provider rows
- ✅ **Managed applications** view — searchable, sortable applications table
  populated from the third-party provider catalog (real brand logos)
- ✅ Flora design system throughout (components + core tokens)
- ✅ Reusable navigation shell (Header, Sidebar) with hover-only product tray
- ✅ TypeScript + Vite setup

#### Dependencies
- `@zendesk-ui/navigation`: ^1.11.1
- `@zendesk-ui/react-components`: ^0.0.1-alpha.1
- `@zendeskgarden/react-components`: ^10.0.0-next.0
- `@zendeskgarden/svg-icons`: ^8.4.0
- `react`: ^18.3.1
- `typescript`: ~6.0.2
- `vite`: ^8.1.0

#### Notes
- The product tray, nav rail, and tooltip actions are illustrative: hoverable
  but non-navigating.
- There is no Support surface in this template — SaaS Management is
  Admin-Center only.
- Table search/filters are visual only (non-functional).

#### Known Issues
None

---

## Future releases

### Planned for v1.1.0
- [ ] Add routing examples (React Router)
- [ ] Wire the "Add connection" flow (identity providers)
- [ ] Functional search/filtering for the applications table
- [ ] Documentation improvements

### Planned for v2.0.0
- [ ] Upgrade to Flora v2 (when released)
- [ ] Breaking API changes (if needed)
- [ ] New navigation patterns

---

## Versioning strategy

This template follows **semantic versioning**:

- **Major (v2.0.0):** Breaking changes (e.g., Flora v2 upgrade, API changes)
- **Minor (v1.1.0):** New features, non-breaking improvements
- **Patch (v1.0.1):** Bug fixes, documentation updates

### Git tags

Each version is tagged in git:

```bash
git tag v1.0.0-saas
```

To clone a specific version:

```bash
git clone --branch v1.0.0-saas git@github.com:zendesk/employee-service-design-kit.git
```

---

## Migration guides

### Migrating to Flora v2

*(Coming soon - depends on Flora release timeline)*

When Flora v2 is released:
1. Review breaking changes in Flora release notes
2. Update component props as needed
3. Test all pages thoroughly
4. Tag as v2.0.0-saas

---

## Upgrading your prototype

If you created a prototype from an older template version:

### Option 1: Fresh start (recommended for major versions)

```bash
# Create new prototype from latest template
./scripts/create-prototype.sh saas-shell my-project-v2

# Copy your custom content from old project
cp -r old-project/src/pages/custom my-project-v2/src/pages/
cp -r old-project/src/data my-project-v2/src/data/

# Test and commit
cd my-project-v2
npm run dev
```

### Option 2: In-place upgrade (minor/patch versions)

```bash
cd my-project

# Update dependencies
npm update
npm install

# Check for breaking changes
git diff package.json

# Test thoroughly
npm run dev
```

---

## Changelog format

Each release includes:

- **Version number** and **date**
- **Type:** Initial Release | Feature Release | Bug Fix | Breaking Change
- **Features:** New capabilities added
- **Changes:** Modified behavior
- **Fixes:** Bug fixes
- **Breaking:** Breaking changes requiring migration
- **Dependencies:** Updated package versions
- **Known Issues:** Current limitations

---

## Support policy

- **Latest version:** Full support
- **Previous minor versions:** Bug fixes only
- **Older versions:** Community support via issues

---

## Questions?

- Check [template README](./README.md)
- See [Flora Updates Guide](../../shared/FLORA_UPDATES.md)
- Search [repository issues](../../../../issues)
- Create a [new issue](../../../../issues/new)
