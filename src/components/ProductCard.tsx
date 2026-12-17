import { FiShoppingCart } from "react-icons/fi"
import { useState } from "react"
import { useCart } from "../context/CartContext"
import { products } from "../data/products"

type ProductCardProps = {
  product: typeof products[number]
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || null)
  const [currentAngle, setCurrentAngle] = useState(0)
  const { addToCart } = useCart()

  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
      <div className="relative group">
        <div className="relative h-64 w-full overflow-hidden">
          <img
            src={product.images[currentAngle].url}
            alt={product.images[currentAngle].alt}
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-2 p-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentAngle(idx)}
                className={`w-2 h-2 rounded-full bg-white/70 hover:bg-white/90 transition-colors ${
                  currentAngle === idx ? "bg-white" : ""
                }`}
              />
            ))}
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-forest-500 font-medium">{product.category}</span>
            <button
              className="text-xs text-slate-500 hover:text-slate-800"
              onClick={addToCart}
            >
              <FiShoppingCart className="mr-1" />
              Add to Cart
            </button>
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-sm text-slate-600 mb-3 line-clamp-3">
            {product.tagline}
          </p>

          <div className="flex items-center space-x-4 mb-4">
            <span className="text-xl font-bold text-forest-700">${selectedVariant?.price || 0}</span>
            <button
              disabled={!selectedVariant?.inStock}
              className={`px-3 py-1 rounded ${
                !selectedVariant?.inStock
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-forest-500 text-white hover:bg-forest-600"
              }`}
              onClick={() => {
                const defaultVariant = product.variants.find((v) => v.id === product.variants[0].id)
                if (defaultVariant) setSelectedVariant(defaultVariant)
              }}
            >
              {selectedVariant?.inStock ? "Buy" : "Out of Stock"}
            </button>
          </div>

          <div className="space-y-1">
            {product.keySpecs.map((spec) => (
              <div key={spec.label} className="flex justify-between text-sm text-slate-500">
                <span>{spec.label}:</span>
                <span>{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}