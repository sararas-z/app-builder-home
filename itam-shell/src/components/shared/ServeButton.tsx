/**
 * Support "Serve" button (Conversations). A static, non-interactive control that
 * replaces the search field in the Support header. Rendered in its disabled /
 * inactive state per the Figma spec: a pill with the "Conversations" label and a
 * neutral count badge. It is intentionally a plain element with no interaction.
 */
export const ServeButton = ({ count = 0 }: { count?: number }) => (
  <div
    aria-hidden="true"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: 32,
      padding: '8px 12px',
      borderRadius: 8,
      background: 'var(--bg-disabled, #e9ebed)',
      whiteSpace: 'nowrap',
    }}
  >
    <span
      style={{
        color: 'var(--fg-disabled, #c2c8cc)',
        fontSize: 12,
        fontWeight: 400,
        lineHeight: '16px',
      }}
    >
      Conversations
    </span>
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: 16,
        height: 16,
        borderRadius: 9999,
        background: 'var(--tag-bg-neutral, #68737d)',
        color: 'var(--tag-fg-neutral, #fff)',
        fontSize: 10,
        fontWeight: 600,
        lineHeight: 1,
        letterSpacing: '0.12px',
      }}
    >
      {count}
    </span>
  </div>
)
