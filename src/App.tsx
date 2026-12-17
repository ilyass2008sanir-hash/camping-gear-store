import { useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { CategoryTabs } from './components/CategoryTabs'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import { ContactModal } from './components/ContactModal'
import { Footer } from './components/Footer'
import { CartProvider } from './context/CartContext'

function App() {
  const [activeCategory, setActiveCategory] = useState('Tout')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <HeroSection />
        <CategoryTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <ProductGrid activeCategory={activeCategory} searchQuery={searchQuery} />
        <CartDrawer />
        <ContactModal />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
