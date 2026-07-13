import type { HTMLAttributes } from 'react'

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Raw SVG markup imported via Vite's `?raw` suffix. */
  svg: string
}

/**
 * Renders a raw Zendesk SVG asset as an inline element.
 *
 * The wrapper forwards `className` (merged with `zd-icon`) so Garden's icon
 * containers can size and color the glyph. The `zd-icon` rule (see index.css)
 * stretches the inner SVG to the span, and the SVGs use `fill="currentColor"`
 * so they inherit color from this element.
 */
export const Icon = ({ svg, className, style, ...props }: IconProps) => (
  <span
    aria-hidden="true"
    className={['zd-icon', className].filter(Boolean).join(' ')}
    {...props}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      ...style,
    }}
    dangerouslySetInnerHTML={{ __html: svg }}
  />
)
