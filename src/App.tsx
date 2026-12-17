import { useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { CategoryTabs } from './components/CategoryTabs'
import { ProductGrid } from './components/ProductGrid'
import { ProductDetail } from './components/ProductDetail'
import { CartDrawer } from './components/CartDrawer'
import { ContactModal } from './components/ContactModal'
import { Footer } from './components/Footer'
import { CartProvider } from './context/CartContext'
import { type Product } from './data/products'

function App() {
  const [activeCategory, setActiveCategory] = useState('Tout')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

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
        <ProductGrid
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onProductClick={setSelectedProduct}
        />
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
        <CartDrawer />
        <ContactModal />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
