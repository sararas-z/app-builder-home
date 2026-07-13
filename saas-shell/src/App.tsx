import { useEffect, useMemo, useState } from 'react'
import { Main, Product } from '@zendesk-ui/navigation'
import { AppHeader } from './components/shared/Header'
import { Sidebar } from './components/shared/Sidebar'
import { FieldOrder } from './pages/FieldOrder'
import { Overview } from './pages/Overview'
import { PRODUCTS } from './products'

/** The product this shell represents; drives the tray button label and current row. */
const CURRENT_PRODUCT = 'admin-center'

/**
 * Zendesk shell wired up with the Flora design system. The `Product` component
 * lays out the header, navigation rail, contextual subnav, and main content
 * area as a full-viewport grid. Passing `products` makes the header render its
 * product tray; the current product sets both the tray button label and the
 * highlighted tray row.
 */
function App() {
  // Which Applications subnav view is active. The subnav (in Sidebar) drives
  // this, and it selects the page rendered in the main content area.
  const [currentView, setCurrentView] = useState<string>('managed-applications')

  // Mark the active product as selected so the tray button label and current
  // row reflect the page we're on.
  const products = useMemo(
    () => PRODUCTS.map((product) => ({ ...product, isSelected: product.value === CURRENT_PRODUCT })),
    [],
  )

  // Header/nav affordances are purely illustrative: hoverable but never active.
  // We swallow clicks/mousedowns on the product tray rows, nav rail buttons, and
  // tooltip action buttons in the capture phase so hover styling keeps working
  // while nothing actually navigates.
  useEffect(() => {
    const BLOCKED = [
      '[data-garden-id="dropdowns.menu.item_anchor"]',
      '[data-garden-id="buttons.button"][data-garden-container-id="containers.tooltip"]',
      '[data-garden-id="navigation.nav-button"]',
    ].join(',')
    const swallow = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (target?.closest(BLOCKED)) {
        event.preventDefault()
        event.stopPropagation()
      }
    }
    document.addEventListener('click', swallow, true)
    document.addEventListener('mousedown', swallow, true)
    return () => {
      document.removeEventListener('click', swallow, true)
      document.removeEventListener('mousedown', swallow, true)
    }
  }, [])

  return (
    <Product locale="en-US" isFlora products={products}>
      <AppHeader />
      <Sidebar currentSubnav={currentView} onSelectSubnav={setCurrentView} />
      <Main id="main-content">
        {currentView === 'overview' ? <Overview /> : <FieldOrder />}
      </Main>
    </Product>
  )
}

export default App
