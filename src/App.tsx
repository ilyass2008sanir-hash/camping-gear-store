import { useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { CategoryTabs } from './components/CategoryTabs'
import { ProductGrid } from './components/ProductGrid'
import { ProductDetail } from './components/ProductDetail'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { ContactModal } from './components/ContactModal'
import { PhotoGalleryModal } from './components/PhotoGalleryModal'
import { Footer } from './components/Footer'
import { CartProvider } from './context/CartContext'
import { type Product } from './data/products'

function App() {
  const [activeCategory, setActiveCategory] = useState('Tout')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showGallery, setShowGallery] = useState(false)

  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header onGalleryClick={() => setShowGallery(true)} />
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
          onCheckout={() => setShowCheckout(true)}
        />
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onCheckout={() => {
            setSelectedProduct(null)
            setShowCheckout(true)
          }}
        />
        <CartDrawer onCheckout={() => setShowCheckout(true)} />
        <CheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
        />
        <PhotoGalleryModal
          isOpen={showGallery}
          onClose={() => setShowGallery(false)}
        />
        <ContactModal />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App