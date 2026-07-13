import { Anchor, Breadcrumb } from '@zendesk-ui/react-components'

export interface Crumb {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: Crumb[]
}

/**
 * Garden breadcrumb trail. Every crumb except the last renders as a link;
 * the final crumb represents the current page and is plain text.
 */
export const Breadcrumbs = ({ items }: BreadcrumbsProps) => (
  <Breadcrumb>
    {items.map((item, index) =>
      index === items.length - 1 || !item.href ? (
        <span key={item.label}>{item.label}</span>
      ) : (
        <Anchor key={item.label} href={item.href} isUnderlined={false}>
          {item.label}
        </Anchor>
      ),
    )}
  </Breadcrumb>
)
