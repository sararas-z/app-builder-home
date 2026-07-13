<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Pattern: Garden Deleted Text

You are suggesting how to implement deleted (strikethrough) text with proper accessibility support using Garden components.

## Implementation

When you encounter deleted text, you should ensure screen reader users understand the "deleted" state:

- Screen reader support for the `<del>` element is poor or inconsistent
- Add visually-hidden text (e.g., "(deleted)") after the deleted content

The component for visually-hidden text is version-gated. Detect the installed `@zendeskgarden/*` version first (see design-system.md) and apply the branch that matches what's installed — don't present both. If an older version is installed and a newer one unlocks a better pattern, recommend the upgrade as a separate change; never bundle a dependency bump into an accessibility fix.

- For the detected version ≥ 8.74.0: use the `<Span hidden>` component.
- For the detected version < 8.74.0: use or create a shared `<VisuallyHidden>` component in the codebase.

## Examples

### Accessibility issues

#### Example 1: Strikethrough text with purely visual styling

**Problem (Critical)** — Missing programmatic context (WCAG 2.2 SC 1.3.1 Info and Relationships). The "deleted" state is conveyed only through visual styling, so someone using assistive technology gets no indication that this text represents deleted content.

```tsx
import React from "react";
import styled from "styled-components";
import { Span } from "@zendeskgarden/react-typography";

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText> and email address</StyledDeletedText> for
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

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText>
        &nbsp;and email address
        <Span hidden>(deleted)</Span>
      </StyledDeletedText>{" "}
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

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText>
        &nbsp;and email address
        <VisuallyHidden>(deleted)</VisuallyHidden>
      </StyledDeletedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

#### Example 2: Deleted text using Garden component without visually-hidden context

**Problem (Critical)** — Missing visually-hidden context (WCAG 2.2 SC 1.3.1 Info and Relationships). While Garden's `<Span tag="del">` provides semantic meaning, screen reader support for the `<del>` element is poor and inconsistent, so someone using assistive technology may not reliably understand that this text represents deleted content without additional context.

```tsx
import React from "react";
import { Span } from "@zendeskgarden/react-typography";

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText tag="del"> and email address</StyledDeletedText> for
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

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText tag="del">
        {" "}
        and email address
        <Span hidden>(deleted)</Span>
      </StyledDeletedText>{" "}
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

const StyledDeletedText = styled(Span)`
  text-decoration: line-through;
`;

const Component = () => {
  return (
    <div>
      Please provide your account number
      <StyledDeletedText tag="del">
        {" "}
        and email address
        <VisuallyHidden>(deleted)</VisuallyHidden>
      </StyledDeletedText>{" "}
      for verification.
    </div>
  );
};

export default Component;
```

Note: This same pattern applies if you see `tag="del"` passed to other Garden type scale components like `<MD>`, `<LG>`, etc.

## Related patterns

**Visually-hidden content**: This pattern uses `<Span hidden>` to add semantic context ("deleted") that's not visible but accessible to screen readers. See visually-hidden-text.md for detailed guidance on implementing visually-hidden content with Garden components.
