import { useEffect, useMemo, useState } from 'react'
import { Main, Product } from '@zendesk-ui/navigation'
import { AppHeader } from './components/shared/Header'
import { Sidebar } from './components/shared/Sidebar'
import { SupportSidebar } from './components/shared/SupportSidebar'
import { AppBuilder } from './pages/AppBuilder'
import { SupportFieldOrder } from './pages/SupportFieldOrder'
import { PRODUCTS } from './products'

/** Products the user can actually navigate to, keyed by their tray anchor href. */
const PRODUCT_ROUTES: Record<string, string> = {
  '#product-admin-center': 'admin-center',
  '#product-support': 'support',
}

/**
 * Zendesk shell wired up with the Flora design system. The `Product` component
 * lays out the header, navigation rail, contextual subnav, and main content
 * area as a full-viewport grid. Passing `products` makes the header render its
 * product tray; the selected product (driven by the active page) sets both the
 * tray button label and the highlighted tray row.
 */
function App() {
  const [currentProduct, setCurrentProduct] = useState<string>('admin-center')

  // Mark the active product as selected so the tray button label and current
  // row reflect the page we're on.
  const products = useMemo(
    () => PRODUCTS.map((product) => ({ ...product, isSelected: product.value === currentProduct })),
    [currentProduct],
  )

  // Header/nav affordances are mostly illustrative: hoverable but never active.
  // The exceptions are the Support and Admin center tray rows, which navigate
  // between the two pages. We handle all of this in the capture phase so the
  // search dialog, nav rail, and non-navigable tray rows stay inert while
  // hover styling keeps working.
  useEffect(() => {
    const BLOCKED = [
      '[data-garden-id="buttons.button"][data-garden-container-id="containers.tooltip"]',
      '[data-garden-id="navigation.nav-button"]',
    ].join(',')
    const swallow = (event: MouseEvent) => {
      const target = event.target as Element | null

      const trayAnchor = target?.closest('[data-garden-id="dropdowns.menu.item_anchor"]')
      if (trayAnchor) {
        const route = PRODUCT_ROUTES[trayAnchor.getAttribute('href') ?? '']
        if (route && event.type === 'click') {
          // Navigate, but prevent the hash jump. Switching `currentProduct`
          // remounts the `Product` subtree (keyed below), which reinitialises
          // the tray with the new current product and closes the menu.
          event.preventDefault()
          event.stopPropagation()
          setCurrentProduct(route)
          return
        }
        // Every other tray row (and mousedown on the navigable ones) is inert.
        event.preventDefault()
        event.stopPropagation()
        return
      }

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

  const isSupport = currentProduct === 'support'

  return (
    // Keyed by product so switching products remounts the chrome — the tray
    // (whose selection state Garden manages internally) reinitialises to the
    // current product and the menu closes, matching a real page navigation.
    <Product key={currentProduct} locale="en-US" isFlora products={products}>
      <AppHeader product={isSupport ? 'support' : 'admin-center'} />
      {isSupport ? <SupportSidebar /> : <Sidebar />}
      <Main id="main-content">
        {isSupport ? <SupportFieldOrder /> : <AppBuilder />}
      </Main>
    </Product>
  )
}

export default App
