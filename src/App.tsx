import React from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { CategoryTabs } from './components/CategoryTabs'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import { ContactModal } from './components/ContactModal'
import { Footer } from './components/Footer'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <HeroSection />
        <CategoryTabs />
        <ProductGrid />
        <CartDrawer />
        <ContactModal />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App