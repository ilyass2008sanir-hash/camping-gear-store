import { useState } from "react"
import { products } from "../data/products"

export const CategoryTabs = () => {
  const categories = Array.from(new Set(products.map((p) => p.category)))
  const [activeCategory, setActiveCategory] = useState(categories[0] || "")

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                activeCategory === category
                  ? "bg-forest-500 text-white hover:bg-forest-600"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}