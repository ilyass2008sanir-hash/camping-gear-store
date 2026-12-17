import { useMemo } from "react"
import { products } from "../data/products"
import { ProductCard } from "./ProductCard"
import { type Product } from "../data/products"

type ProductGridProps = {
  activeCategory: string
  searchQuery: string
  onProductClick?: (product: Product) => void
  onCheckout?: () => void
}

export const ProductGrid = ({ activeCategory, searchQuery, onProductClick, onCheckout }: ProductGridProps) => {
  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return products.filter((p) => {
      const matchesCategory = activeCategory === "Tout" || p.category === activeCategory
      if (!matchesCategory) return false
      if (!query) return true
      const haystack = [p.name, p.tagline, p.description, p.category]
        .join(" ")
        .toLowerCase()
      return haystack.includes(query)
    })
  }, [activeCategory, searchQuery])

  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Nos 7 essentiels de camping</h2>
        <p className="text-center text-slate-600 mb-10">
          L'essentiel, rien de plus. Commandez directement sur WhatsApp.
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="text-lg font-medium">Aucun produit trouvé</p>
            <p className="text-sm mt-1">
              Essayez un autre mot-clé ou sélectionnez « Tout ».
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onCheckout={onCheckout} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
