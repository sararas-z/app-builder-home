<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Pattern: Menu Navigation

You are reviewing instances of the Garden `<Menu>` component that contains navigation links (e.g., dropdown navigation menus, kebab menus).

## Implementation

When you encounter a menu containing navigation links, you should recommend:

- Use `<Menu>` from `@zendeskgarden/react-dropdowns` with the `button` prop to define the trigger element
- Use `<Item>` components with both `value` (required identifier) and `href` (navigation destination) props
- Use `<Separator>` component to visually group related navigation items
- The menu button must have an accessible name (use `aria-label` for icon-only buttons)
- **Links inside a menu are still navigation links** — even though they're wrapped in a menu component, they navigate to different pages

The navigation link support is version-gated. Detect the installed `@zendeskgarden/*` version first (see design-system.md) and apply the branch that matches what's installed — don't present both. If an older version is installed and a newer one unlocks a better pattern, recommend the upgrade as a separate change; never bundle a dependency bump into an accessibility fix.

- For the detected version ≥ 9.7.0: Use `@zendeskgarden/react-dropdowns` (not `.legacy`). Navigation link support was added in v9.7.0, implementing the [WAI-ARIA Menu Button Pattern for links](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/). When an `Item` has an `href` prop, it renders as an anchor element with `role="menuitem"` inside a `<ul role="menu">`.
- For the detected version < 9.7.0: Encourage upgrading to Garden ^9.7.0 to use the built-in navigation link support in `@zendeskgarden/react-dropdowns`. As a last resort, if upgrading is not possible, use the `useMenu` hook from `@zendeskgarden/container-menu` (requires ^1.0.0 for href support) to build a custom navigation menu that follows the APG pattern.

## Examples

### Accessibility issues

#### Example 1: Using onChange for navigation instead of href

```tsx
import React from "react";
import { Tooltip } from "@zendeskgarden/react-tooltips";
import { Menu, Item, Separator } from "@zendeskgarden/react-dropdowns";
import { IconButton } from "@zendeskgarden/react-buttons";
import { ReactComponent as UserIcon } from "@zendeskgarden/svg-icons/src/16/user-solo-fill.svg";
import { translate as t } from "utils/i18n";

const UserAccountMenu = ({ user }) => {
  const handleNavigation = (value) => {
    const routes = {
      profile: `/users/${user.id}`,
      settings: "/settings",
      preferences: "/preferences",
      logout: "/logout",
    };
    window.location.href = routes[value];
  };

  return (
    <Menu
      button={(props) => (
        <Tooltip content={t("txt.navigation.user_menu"} isLabel>
          <IconButton {...props}>
            <UserIcon aria-hidden="true" />
          </IconButton>
        </Tooltip>
      )}
      onChange={handleNavigation}
    >
      <Item value="profile">{t("txt.navigation.my_profile")}</Item>
      <Item value="settings">{t("txt.navigation.account_settings")}</Item>
      <Item value="preferences">{t("txt.navigation.preferences")}</Item>
      <Separator />
      <Item value="logout">{t("txt.navigation.sign_out")}</Item>
    </Menu>
  );
};

export default UserAccountMenu;
```

**Problem (Critical)** — Navigation links implemented as menu items without href (WCAG 2.2 SC 1.3.1 Info and Relationships; WCAG 2.2 SC 4.1.2 Name, Role, Value). Using `onChange` with `window.location.href` makes these menu items behave like navigation links, but assistive technology announces them as generic menu items without exposing link semantics. Users cannot right-click to open in a new tab, copy the link URL, or use standard browser navigation features, and search engines cannot discover these navigation destinations.

**Accessible Garden implementation** — for the detected version ≥ 9.7.0, add the `href` prop to each `<Item>` component:

```tsx
import React from "react";
import { Menu, Item, Separator } from "@zendeskgarden/react-dropdowns";
import { Button } from "@zendeskgarden/react-buttons";
import { Avatar } from "@zendeskgarden/react-avatars";
import { translate as t } from "utils/i18n";

const UserAccountMenu = ({ user }) => {
  return (
    <Menu
      button={(props) => (
        <Button
          {...props}
          isBasic
          aria-label={t("txt.navigation.user_menu", { name: user.name })}
        >
          <Avatar size="small">
            <img src={user.avatarUrl} alt="" />
          </Avatar>
          <Button.Text>{user.name}</Button.Text>
        </Button>
      )}
    >
      <Item value="profile" href={`/users/${user.id}`}>
        {t("txt.navigation.my_profile")}
      </Item>
      <Item value="settings" href="/settings">
        {t("txt.navigation.account_settings")}
      </Item>
      <Item value="preferences" href="/preferences">
        {t("txt.navigation.preferences")}
      </Item>
      <Separator />
      <Item value="logout" href="/logout">
        {t("txt.navigation.sign_out")}
      </Item>
    </Menu>
  );
};

export default UserAccountMenu;
```

**Important**: When an `<Item>` has an `href` prop, Garden automatically renders it as an anchor element with `role="menuitem"` inside a `<ul role="menu">`, following the [WAI-ARIA Menu Button Pattern for links](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/). This preserves standard link behavior (right-click, new tab, URL preview) while maintaining the menu interaction pattern. Remove the `onChange` handler entirely; navigation is handled by the browser's native link behavior.

**For the detected version < 9.7.0** — upgrade to Garden ^9.7.0 to use the built-in navigation link support in `@zendeskgarden/react-dropdowns`. This provides the best accessibility and maintainability.

As a last resort, if upgrading is not possible, you can use the `useMenu` hook from `@zendeskgarden/container-menu` (requires ^1.0.0 for href support) to build a custom navigation menu that follows the [WAI-ARIA Navigation Menu Button Example](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/). See the [useMenu documentation](https://github.com/zendeskgarden/react-containers/tree/main/packages/menu) for implementation details.
