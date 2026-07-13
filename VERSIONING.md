# ITAM template - version history

This document tracks version history and provides migration guidance for the ITAM shell template.

## Current version

**v1.1.0** - June 27, 2026

Support page updated with production-like asset records table.

---

## Version history

### v1.1.0 - 2026-06-27

**Support page update**

Updated Support page with production-like asset records table matching current ITAM implementation.

#### What's new
- ✅ Asset records table with 80 realistic records (Laptops, Desktops, Mobile)
- ✅ Production default columns (Name, Asset type, Model, Status, Location, Purchase date, User)
- ✅ Sortable columns (Name, Model, Purchase date)
- ✅ Status indicators with colored dots matching production
- ✅ Horizontal scroll with sticky first column
- ✅ Frozen checkbox and icon columns
- ✅ Search and filters UI (non-functional, for visual reference)
- ✅ "Create record" button (non-functional, for visual reference)

#### Changes
- Replaced example field order content with full asset records table
- Updated Support page to match production asset management screens
- Added realistic mock data (companies, locations, users, dates 2019-2025)
- Added asset columns configuration (15 fields: 7 visible, 8 hidden)

#### Dependencies
- No new dependencies added
- Uses existing Garden table components

#### Notes
- Admin Center page remains unchanged (field order example)
- This template now provides production-accurate starting point for Support ITAM prototypes
- Table UI is for visual design only (search/filters non-functional)

---

### v1.0.0 - 2026-06-25

**Initial release**

First stable version of the ITAM shell template with Admin Center and Support page structures.

#### Features
- ✅ Admin Center page shells with Flora design system
- ✅ Support page structure (Flora-ready)
- ✅ Product switcher navigation (Admin Center ↔ Support)
- ✅ Reusable navigation shell (Header, Sidebar)
- ✅ Example field order page
- ✅ Design tokens and guidelines
- ✅ TypeScript + Vite setup

#### Dependencies
- `@zendesk-ui/navigation`: ^1.11.1
- `@zendesk-ui/react-components`: ^0.0.1-alpha.1
- `@zendeskgarden/react-components`: ^10.0.0-next.0
- `@zendeskgarden/svg-icons`: ^8.4.0
- `react`: ^18.3.1
- `typescript`: ~6.0.2
- `vite`: ^8.1.0

#### Known Issues
None

---

## Future releases

### Planned for v1.2.0
- [ ] Add routing examples (React Router)
- [ ] Add form page templates
- [ ] Add modal/dialog examples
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
git tag v1.0.0-itam
git tag v1.1.0-itam
```

To clone a specific version:

```bash
git clone --branch v1.0.0-itam git@github.com:zendesk/employee-service-design-kit.git
```

---

## Migration guides

### Migrating from v1.0.0 to v1.1.0

*(Coming soon - no breaking changes expected)*

### Migrating to Flora v2

*(Coming soon - depends on Flora release timeline)*

When Flora v2 is released:
1. Review breaking changes in Flora release notes
2. Update component props as needed
3. Test all pages thoroughly
4. Tag as v2.0.0-itam

---

## Upgrading your prototype

If you created a prototype from an older template version:

### Option 1: Fresh start (recommended for major versions)

```bash
# Create new prototype from latest template
./scripts/create-prototype.sh itam my-project-v2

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
