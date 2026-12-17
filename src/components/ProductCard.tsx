import { useState } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { FiShoppingCart } from "react-icons/fi"
import { useCart } from "../context/CartContext"
import { buildProductWhatsAppLink, type Product } from "../data/products"

const angleLabels: Record<string, string> = {
  front: "Studio",
  detail: "Détail",
  "in-use": "En situation",
}

type ProductCardProps = {
  product: Product
  onClick?: (product: Product) => void
}

export const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || null)
  const [currentAngle, setCurrentAngle] = useState(0)
  const { addToCart } = useCart()

  const handleClick = () => {
    if (onClick) onClick(product)
  }

  return (
    <div
      onClick={handleClick}
      className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow flex flex-col cursor-pointer"
    >
      <div className="relative group">
        <div className="relative h-64 w-full overflow-hidden">
          <img
            src={product.images[currentAngle].url}
            alt={product.images[currentAngle].alt}
            loading="lazy"
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-3 p-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation()
                  setCurrentAngle(idx)
                }}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors ${
                  currentAngle === idx
                    ? "bg-white text-slate-900"
                    : "bg-black/40 text-white hover:bg-black/60"
                }`}
              >
                {angleLabels[img.angle] ?? img.angle}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col flex-1">
        <span className="text-xs text-forest-500 font-medium mb-1">{product.category}</span>

        <h3 className="text-lg font-semibold text-foreground mb-1">{product.name}</h3>

        <p className="text-sm text-slate-600 mb-3">{product.tagline}</p>

        <div className="grid grid-cols-2 gap-x-3 gap-y-1 mb-4">
          {product.keySpecs.map((spec) => (
            <div key={spec.label} className="text-xs text-slate-500">
              <span className="font-medium text-slate-600">{spec.label} :</span>{" "}
              {spec.value}
            </div>
          ))}
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xl font-bold text-forest-700">
              {selectedVariant?.price ?? 0} DH
            </span>
            <select
              onClick={(e) => e.stopPropagation()}
              value={selectedVariant?.id ?? ""}
              onChange={(e) => {
                const v = product.variants.find((v) => v.id === e.target.value)
                if (v) setSelectedVariant(v)
              }}
              className="text-sm border border-slate-300 rounded px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-forest-500 cursor-pointer"
            >
              {product.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                selectedVariant &&
                  addToCart({
                    productId: product.id,
                    variantId: selectedVariant.id,
                    quantity: 1,
                    name: product.name,
                    price: selectedVariant.price,
                    image: product.images[0].url,
                    variantName: selectedVariant.name,
                  })
              }}
              disabled={!selectedVariant?.inStock}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-forest-500 text-forest-700 hover:bg-forest-50 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiShoppingCart />
              Panier
            </button>

            <a
              href={buildProductWhatsAppLink(product, selectedVariant?.name, selectedVariant?.price)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1da851] transition-colors text-center"
            >
              <FaWhatsapp className="text-base" />
              Commander
            </a>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              handleClick()
            }}
            className="mt-3 w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-slate-300 text-slate-600 hover:border-forest-500 hover:text-forest-700 text-sm font-medium transition-colors"
          >
            Voir les détails
          </button>
        </div>
      </div>
    </div>
  )
}
