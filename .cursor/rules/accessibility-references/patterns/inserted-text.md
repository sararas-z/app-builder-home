<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Pattern: Garden Inserted Text

You are suggesting how to implement inserted (underlined) text with proper accessibility support using Garden components.

## Implementation

When you encounter inserted text, you should ensure screen reader users understand the "inserted" state:

- Screen reader support for the `<ins>` element and underline styling is poor or inconsistent
- Add visually-hidden text (e.g., "(inserted)") after the inserted content

The component for visually-hidden text is version-gated. Detect the installed `@zendeskgarden/*` version first (see design-system.md) and apply the branch that matches what's installed — don't present both. If an older version is installed and a newer one unlocks a better pattern, recommend the upgrade as a separate change; never bundle a dependency bump into an accessibility fix.

- For the detected version ≥ 8.74.0: use the `<Span hidden>` component.
- For the detected version < 8.74.0: use or create a shared `<VisuallyHidden>` component in the codebase.

## Examples

### Accessibility issues

#### Example 1: Underlined text with purely visual styling

**Problem (Critical)** — Missing programmatic context (WCAG 2.2 SC 1.3.1 Info and Relationships). The "inserted" state is conveyed only through visual styling, so someone using assistive technology gets no indication that this text represents inserted content.

```tsx
import React from "react";
import styled from "styled-components";

const StyledInsertedText = styled.div`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>Please provide your account <StyledInsertedText>number</StyledInsertedText> for verification.<div>
  );
};

export default Component;
```

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, add visually-hidden context with the Garden `<Span hidden>` component:

```tsx
import React from "react";
import styled from "styled-components";
import { Span } from "@zendeskgarden/react-typography";

const StyledInsertedText = styled.div`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>
      Please provide your account{" "}
      <StyledInsertedText>
        number
        <Span hidden>(inserted)</Span>
      </StyledInsertedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

**For the detected version < 8.74.0** — use or create a shared visually-hidden component to add extra context:

```tsx
import React from "react";
import styled from "styled-components";
import VisuallyHidden from "../components/VisuallyHidden";

const StyledInsertedText = styled.div`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>
      Please provide your account{" "}
      <StyledInsertedText>
        number
        <VisuallyHidden>(inserted)</VisuallyHidden>
      </StyledInsertedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

#### Example 2: Inserted text using Garden component without visually-hidden context

**Problem (Critical)** — Missing visually-hidden context (WCAG 2.2 SC 1.3.1 Info and Relationships). While Garden's `<Span tag="ins">` provides semantic meaning, screen reader support for the `<ins>` element is poor and inconsistent, so someone using assistive technology may not reliably understand that this text represents inserted content without additional context.

```tsx
import React from "react";
import styled from "styled-components";
import { Span } from "@zendeskgarden/react-typography";

const StyledInsertedText = styled(Span)`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>
      Please provide your account{" "}
      <StyledInsertedText tag="ins">number</StyledInsertedText> for
      verification.
    </div>
  );
};

export default Component;
```

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, add visually-hidden context with the Garden `<Span hidden>` component:

```tsx
import React from "react";
import styled from "styled-components";
import { Span } from "@zendeskgarden/react-typography";

const StyledInsertedText = styled(Span)`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>
      Please provide your account{" "}
      <StyledInsertedText tag="ins">
        number
        <Span hidden>(inserted)</Span>
      </StyledInsertedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

**For the detected version < 8.74.0** — use or create a shared visually-hidden component to add extra context:

```tsx
import React from "react";
import styled from "styled-components";
import { Span } from "@zendeskgarden/react-typography";
import VisuallyHidden from "../components/VisuallyHidden";

const StyledInsertedText = styled(Span)`
  text-decoration: underline;
`;

const Component = () => {
  return (
    <div>
      Please provide your account{" "}
      <StyledInsertedText tag="ins">
        number
        <VisuallyHidden>(inserted)</VisuallyHidden>
      </StyledInsertedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

Note: This same pattern applies if you see `tag="ins"` passed to other Garden type scale components like `<MD>`, `<LG>`, etc.

## Related patterns

**Visually-hidden content**: This pattern uses `<Span hidden>` to add semantic context ("inserted") that's not visible but accessible to screen readers. See visually-hidden-text.md for detailed guidance on implementing visually-hidden content with Garden components.
