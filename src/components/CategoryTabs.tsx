import { RiSearchLine } from "react-icons/ri"
import { CATEGORIES } from "../data/products"

type CategoryTabsProps = {
  activeCategory: string
  onCategoryChange: (category: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export const CategoryTabs = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: CategoryTabsProps) => {
  return (
    <section className="py-8 bg-slate-50" id="produits">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex flex-wrap gap-3 flex-1">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full font-medium text-sm transition-colors ${
                  activeCategory === category
                    ? "bg-forest-500 text-white hover:bg-forest-600"
                    : "border border-slate-300 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative md:w-72">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-forest-500 focus:ring-1 focus:ring-forest-500"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
