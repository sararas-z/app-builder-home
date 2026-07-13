<!--
Vendored from the zendesk-accessibility plugin (zendesk/claude-code-marketplace,
plugins/zendesk-accessibility/), authored by the Zendesk Product Accessibility team.
Copied into the Employee Service Design Kit as offline reference for the /a11y-explore
and /a11y-check skills. Do not edit here to change behavior upstream — this is a vendored copy.
-->

# Pattern: Garden Visually-Hidden Text

Hide content on screen — but not from screen readers — using Garden components.

## Implementation

When you identify content that is conveyed visually but not explicitly stated in the interface, recommend visually-hidden text to provide additional context to screen reader users. Use cases:

- Add labels when screen reader support for certain HTML elements is poor or nonexistent
- Add labels when visual design shows key/value pairs without visible labels
- Identify who is speaking in chat or messaging interfaces
- Provide descriptive text for visual cues or relationships that are conveyed through visual design

The component is version-gated. Detect the installed `@zendeskgarden/*` version first (see design-system.md) and apply the branch that matches what's installed — don't present both. If an older version is installed and a newer one unlocks a better pattern, recommend the upgrade as a separate change; never bundle a dependency bump into an accessibility fix.

- For the detected version ≥ 8.74.0: use the `<Span hidden>` component.
- For the detected version < 8.74.0: use or create a shared `<VisuallyHidden>` component in the codebase.

## Examples

### Accessibility issues

#### Example 1: Using display: none instead of visually-hidden pattern

```tsx
import React from "react";
import styled from "styled-components";
import { Button } from "@zendeskgarden/react-buttons";
import { translate as t } from "utils/i18n";

const VisuallyHiddenText = styled.div`
  display: none;
`;

const QuickPrompts = () => {
  return (
    <div aria-label={t("txt.quick_prompts")} role="group">
      <Button>
        {t("txt.quick_prompts.button.route_tickets")}
        <VisuallyHiddenText>
          {t("txt.quick_prompts.warning")}
        </VisuallyHiddenText>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.check_intent_setup")}
        <VisuallyHiddenText>
          {t("txt.quick_prompts.warning")}
        </VisuallyHiddenText>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.explain_intent")}
        <VisuallyHiddenText>
          {t("txt.quick_prompts.warning")}
        </VisuallyHiddenText>
      </Button>
    </div>
  );
};

export default QuickPrompts;
```

Translation keys:

```yml
- translation:
    key: "txt.quick_prompts"
    title: "[A11Y] Visually-hidden label for Admin Copilot quick prompts button group"
    value: "Suggested Copilot prompts"
- translation:
    key: "txt.quick_prompts.button.route_tickets"
    title: "Label for Admin Copilot quick prompt button to route specific tickets to assignee"
    value: "Route specific tickets to assignee"
- translation:
    key: "txt.quick_prompts.button.check_intent_setup"
    title: "Label for Admin Copilot quick prompt button to check intent setup"
    value: "Check my intent setup"
- translation:
    key: "txt.quick_prompts.button.explain_intent"
    title: "Label for Admin Copilot quick prompt button to explain intent"
    value: "Explain intent"
- translation:
    key: "txt.quick_prompts.warning"
    title: "[A11Y] Additional label text to let screen reader users know what will happen when they press a quick prompt button"
    value: "(starts a new conversation with Copilot)"
```

**Problem (Critical)** — Using display: none to hide content (WCAG 2.2 SC 1.3.1 Info and Relationships). Elements with `display: none` are completely hidden from the accessibility tree. Screen readers will not announce "(starts a new conversation with Copilot)" at all. Use the visually-hidden pattern instead.

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, use Garden's `<Span hidden>` which uses the visually-hidden pattern (accessible to screen readers):

```tsx
import React from "react";
import { Button } from "@zendeskgarden/react-buttons";
import { Span } from "@zendeskgarden/react-typography";
import { translate as t } from "utils/i18n";

const QuickPrompts = () => {
  return (
    <div aria-label={t("txt.quick_prompts")} role="group">
      <Button>
        {t("txt.quick_prompts.button.route_tickets")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.check_intent_setup")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.explain_intent")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
    </div>
  );
};

export default QuickPrompts;
```

**For the detected version < 8.74.0** — use or create a shared `<VisuallyHidden>` component:

```tsx
import React from "react";
import { Button } from "@zendeskgarden/react-buttons";
import { translate as t } from "utils/i18n";
import VisuallyHidden from "../components/VisuallyHidden";

const QuickPrompts = () => {
  return (
    <div aria-label={t("txt.quick_prompts")} role="group">
      <Button>
        {t("txt.quick_prompts.button.route_tickets")}
        <VisuallyHidden>{t("txt.quick_prompts.warning")}</VisuallyHidden>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.check_intent_setup")}
        <VisuallyHidden>{t("txt.quick_prompts.warning")}</VisuallyHidden>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.explain_intent")}
        <VisuallyHidden>{t("txt.quick_prompts.warning")}</VisuallyHidden>
      </Button>
    </div>
  );
};

export default QuickPrompts;
```

#### Example 2: Key/value pairs with visually-implied keys

```tsx
import React from "react";
import { Anchor } from "@zendeskgarden/react-buttons";
import { MD } from "@zendeskgarden/react-typography";

const WorkListItem = () => {
  return (
    <div>
      <MD isBold>Jane Doe</MD>
      <Anchor href="/tickets/376">
        <MD isBold>Conversation with Jane Doe</MD>
      </Anchor>
      <MD>Open</MD>
      <MD>Conversation ended</MD>
      <MD tag="time" datetime="2026-03-31T19:17:44.000Z">
        Mar 31, 2026 5:44 pm
      </MD>
      <MD>#376</MD>
    </div>
  );
};

export default WorkListItem;
```

**Problem (Major)** — Missing terms (WCAG 2.2 SC 1.3.1 Info and Relationships). Visual relationships between labels and values are implied by design but not explicit in the markup. Someone using assistive technology won't have the context to understand what each value represents.

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, add visually-hidden keys with the Garden `<Span hidden>` component:

```tsx
import React from "react";
import { Anchor } from "@zendeskgarden/react-buttons";
import { MD, Span } from "@zendeskgarden/react-typography";

const WorkListItem = () => {
  return (
    <div>
      <div>
        <Span hidden>User name:</Span>
        <MD isBold>Jane Doe</MD>
      </div>
      <div>
        <Span hidden>Ticket name:</Span>
        <Anchor href="/tickets/376">
          <MD isBold>Conversation with Jane Doe</MD>
        </Anchor>
      </div>
      <div>
        <Span hidden>Ticket status:</Span>
        <MD>Open</MD>
      </div>
      <div>
        <Span hidden>Last message preview:</Span>
        <MD>Conversation ended</MD>
      </div>
      <div>
        <Span hidden>Last message timestamp:</Span>
        <MD tag="time" datetime="2026-03-31T19:17:44.000Z">
          Mar 31, 2026 5:44 pm
        </MD>
      </div>
      <div>
        <Span hidden>Ticket number:</Span>
        <MD>#376</MD>
      </div>
    </div>
  );
};

export default WorkListItem;
```

**For the detected version < 8.74.0** — use or create a shared `<VisuallyHidden>` component and then use it to add visually-hidden keys:

```tsx
import React from "react";
import { Anchor } from "@zendeskgarden/react-buttons";
import { MD } from "@zendeskgarden/react-typography";
import VisuallyHidden from "../components/VisuallyHidden";

const WorkListItem = () => {
  return (
    <div>
      <div>
        <VisuallyHidden>User name:</VisuallyHidden>
        <MD isBold>Jane Doe</MD>
      </div>
      <div>
        <VisuallyHidden>Ticket name:</VisuallyHidden>
        <Anchor href="/tickets/376">
          <MD isBold>Conversation with Jane Doe</MD>
        </Anchor>
      </div>
      <div>
        <VisuallyHidden>Ticket status:</VisuallyHidden>
        <MD>Open</MD>
      </div>
      <div>
        <VisuallyHidden>Last message preview:</VisuallyHidden>
        <MD>Conversation ended</MD>
      </div>
      <div>
        <VisuallyHidden>Last message timestamp:</VisuallyHidden>
        <MD tag="time" datetime="2026-03-31T19:17:44.000Z">
          Mar 31, 2026 5:44 pm
        </MD>
      </div>
      <div>
        <VisuallyHidden>Ticket number:</VisuallyHidden>
        <MD>#376</MD>
      </div>
    </div>
  );
};

export default WorkListItem;
```

#### Example 3: Chat interface with visually-implied sender information

```tsx
import React from "react";
import { MD } from "@zendeskgarden/react-typography";
import ChatBubble from "./ChatBubble";

const ChatLog = () => {
  return (
    <div role="log">
      <ChatBubble>
        <MD>I'm having trouble logging in. It says my account is locked.</MD>
      </ChatBubble>
      <ChatBubble>
        <MD>
          I can certainly help with that! It looks like there were too many
          failed password attempts. Would you like me to send a password reset
          link to your email ending in @gmail.com?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <MD>
          Yes, please. Also, can you tell me if my last payment went through?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <MD>
          Link sent! Checking your billing... Yes, your payment for March was
          successful. Is there anything else you need?
        </MD>
      </ChatBubble>
    </div>
  );
};

export default ChatLog;
```

**Problem (Major)** — Missing sender name (WCAG 2.2 SC 1.3.1 Info and Relationships). Sender identity is implied through visual design but not explicit in the markup. Screen reader users need explicit identification to distinguish between different speakers in the conversation.

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, add the message sender's name with the Garden `<Span hidden>` component:

```tsx
import React from "react";
import { MD, Span } from "@zendeskgarden/react-typography";
import ChatBubble from "./ChatBubble";

const ChatLog = () => {
  return (
    <div role="log">
      <ChatBubble>
        <Span hidden>You said:</Span>
        <MD>I'm having trouble logging in. It says my account is locked.</MD>
      </ChatBubble>
      <ChatBubble>
        <Span hidden>Copilot said:</Span>
        <MD>
          I can certainly help with that! It looks like there were too many
          failed password attempts. Would you like me to send a password
          reset link to your email ending in @gmail.com?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <Span hidden>You said:</Span>
        <MD>
          Yes, please. Also, can you tell me if my last payment went through?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <Span hidden>Copilot said:</Span>
        <MD>
          Link sent! Checking your billing... Yes, your payment for March was
          successful. Is there anything else you need?
        </MD>
      </ChatBubble>
    </div>
  );
};

export default ChatLog;
```

**For the detected version < 8.74.0** — use or create a shared `<VisuallyHidden>` component:

```tsx
import React from "react";
import { MD } from "@zendeskgarden/react-typography";
import ChatBubble from "./ChatBubble";
import VisuallyHidden from "../components/VisuallyHidden";

const ChatLog = () => {
  return (
    <div role="log">
      <ChatBubble>
        <VisuallyHidden>You said:</VisuallyHidden>
        <MD>I'm having trouble logging in. It says my account is locked.</MD>
      </ChatBubble>
      <ChatBubble>
        <VisuallyHidden>Copilot said:</VisuallyHidden>
        <MD>
          I can certainly help with that! It looks like there were too many
          failed password attempts. Would you like me to send a password
          reset link to your email ending in @gmail.com?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <VisuallyHidden>You said:</VisuallyHidden>
        <MD>
          Yes, please. Also, can you tell me if my last payment went through?
        </MD>
      </ChatBubble>
      <ChatBubble>
        <VisuallyHidden>Copilot said:</VisuallyHidden>
        <MD>
          Link sent! Checking your billing... Yes, your payment for March was
          successful. Is there anything else you need?
        </MD>
      </ChatBubble>
    </div>
  );
};

export default ChatLog;
```

**Reference**: Web Chat accessibility considerations, by Craig Abbott: <https://www.craigabbott.co.uk/blog/web-chat-accessibility-considerations/>

### Garden adoption opportunities

#### Example 4: Visually-hidden text using custom component instead of Garden

```tsx
import React from 'react';
import styled from 'styled-components`;
import { Button } from "@zendeskgarden/react-buttons";
import { translate as t } from "utils/i18n";

const VisuallyHidden = styled.div`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

const QuickPrompts = () => {
  return (
    <div aria-label={t("txt.quick_prompts")} role="group">
      <Button>
        {t("txt.quick_prompts.button.route_tickets")}
        <VisuallyHidden>
          {t("txt.quick_prompts.warning")}
        </VisuallyHidden>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.check_intent_setup")}
        <VisuallyHidden>
          {t("txt.quick_prompts.warning")}
        </VisuallyHidden>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.explain_intent")}
        <VisuallyHidden>
          {t("txt.quick_prompts.warning")}
        </VisuallyHidden>
      </Button>
    </div>
  );
};

export default QuickPrompts;
```

Translation keys:

```yml
- translation:
    key: "txt.quick_prompts"
    title: "[A11Y] Visually-hidden label for Admin Copilot quick prompts button group"
    value: "Suggested Copilot prompts"
- translation:
    key: "txt.quick_prompts.button.route_tickets"
    title: "Label for Admin Copilot quick prompt button to route specific tickets to assignee"
    value: "Route specific tickets to assignee"
- translation:
    key: "txt.quick_prompts.button.check_intent_setup"
    title: "Label for Admin Copilot quick prompt button to check intent setup"
    value: "Check my intent setup"
- translation:
    key: "txt.quick_prompts.button.explain_intent"
    title: "Label for Admin Copilot quick prompt button to explain intent"
    value: "Explain intent"
- translation:
    key: "txt.quick_prompts.warning"
    title: "[A11Y] Additional label text to let screen reader users know what will happen when they press a quick prompt button"
    value: "(starts a new conversation with Copilot)"
```

**Garden adoption opportunity (Minor)** — Not using Garden components. The code creates a custom visually-hidden component instead of using Garden's built-in component. Using Garden components ensures consistency with the design system.

**Accessible Garden implementation** — for the detected version ≥ 8.74.0, replace the custom component with Garden's `<Span hidden>` component:

```tsx
import React from "react";
import { Button } from "@zendeskgarden/react-buttons";
import { Span } from "@zendeskgarden/react-typography";
import { translate as t } from "utils/i18n";

const QuickPrompts = () => {
  return (
    <div aria-label={t("txt.quick_prompts")} role="group">
      <Button>
        {t("txt.quick_prompts.button.route_tickets")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.check_intent_setup")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
      <Button>
        {t("txt.quick_prompts.button.explain_intent")}
        <Span hidden>{t("txt.quick_prompts.warning")}</Span>
      </Button>
    </div>
  );
};

export default QuickPrompts;
```

**For the detected version < 8.74.0** — upgrade Garden to access the `<Span hidden>` component.

## Related patterns

**Dynamic announcements**: Visually-hidden content often changes dynamically and needs screen reader announcements. See live-regions.md for guidance on `role="status"`, `role="alert"`, and `aria-live` attributes, as needed.

**Semantic context patterns**: Visually-hidden text is often part of semantic context patterns that use `<Span hidden>` to add context for screen readers. See these files as needed:

- deleted-text.md - Add "(deleted)" context for strikethrough text
- inserted-text.md - Add "(inserted)" context for underlined text
- masked-data.md - Add "(masked)" or "(redacted)" context for obscured sensitive data
