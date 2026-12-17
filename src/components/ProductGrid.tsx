import { products } from "../data/products"
import { ProductCard } from "./ProductCard"

export const ProductGrid = () => {
  const categoryOrder = [
    "Shelters & Tents",
    "Camp Kitchen & Stoves",
    "Lighting & Power",
    "Navigation & Multi-Tools",
    "Packs & Sleep Systems",
  ]

  const categories = Array.from(new Set(products.map((p) => p.category))).sort(
    (a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
  )

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Explore Our Collection
        </h2>

        {categories.map((category) => (
          <div key={category} className="mb-16">
            <h3 className="text-2xl font-semibold mb-6 text-forest-700">
              {category}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products
                .filter((p) => p.category === category)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}