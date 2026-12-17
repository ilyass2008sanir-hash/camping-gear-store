import { useState, useEffect } from "react"
import { FaWhatsapp, FaTimes, FaShoppingCart } from "react-icons/fa"
import { useCart } from "../context/CartContext"
import { buildProductWhatsAppLink, type Product } from "../data/products"

type ProductDetailProps = {
  product: Product | null
  onClose: () => void
}

export const ProductDetail = ({ product, onClose }: ProductDetailProps) => {
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants[0] || null
  )
  const [currentAngle, setCurrentAngle] = useState(0)
  const { addToCart } = useCart()

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0])
      setCurrentAngle(0)
    }
  }, [product])

  if (!product) return null

  const handleAddToCart = () => {
    if (selectedVariant) {
      addToCart({
        productId: product.id,
        variantId: selectedVariant.id,
        quantity: 1,
        name: product.name,
        price: selectedVariant.price,
        image: product.images[0].url,
        variantName: selectedVariant.name,
      })
    }
  }

  const whatsappMessage = selectedVariant
    ? `Bonjour, je souhaite commander : ${product.name} (${selectedVariant.name}) - ${selectedVariant.price} DH. Pouvez-vous me confirmer la disponibilité et les modalités de livraison ?`
    : `Bonjour, je souhaite commander : ${product.name} - ${selectedVariant?.price ?? 0} DH. Pouvez-vous me confirmer la disponibilité et les modalités de livraison ?`

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 pb-20 px-4 bg-black/50">
        <div className="relative bg-card rounded-xl max-w-4xl w-full mx-auto shadow-xl border border-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          >
            <FaTimes className="text-slate-600" />
          </button>

          <div className="grid md:grid-cols-2 gap-6 p-6">
            <div>
              <div className="relative h-80 w-full overflow-hidden rounded-lg mb-4">
                <img
                  src={product.images[currentAngle].url}
                  alt={product.images[currentAngle].alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex gap-2 mb-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentAngle(idx)}
                    className="flex-1 overflow-hidden rounded-md"
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-20 object-cover opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-forest-100 text-forest-700 rounded-full mb-2 w-fit">
                {product.category}
              </span>

              <h2 className="text-2xl font-bold text-foreground mb-2">{product.name}</h2>

              <p className="text-slate-600 mb-4">{product.tagline}</p>

              <div className="space-y-3 mb-6">
                <h3 className="text-lg font-semibold text-foreground">Utilités & Cas d'usage</h3>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Nuit en montagne - sol froid et vent</li>
                  <li>• Bivouac - installation rapide et confortable</li>
                  <li>• Randonnée de plusieurs jours - légèreté et compacité</li>
                  <li>• Sécurité nocturne - visibilité et repérabilité</li>
                  <li>• Protection contre les insectes - sommeil agréable</li>
                </ul>
              </div>

              <div className="space-y-2 mb-6">
                <h3 className="text-lg font-semibold text-foreground">Caractéristiques techniques</h3>
                <div className="text-sm text-slate-600">
                  <p><strong>Poids :</strong> {product.weight}</p>
                  <p><strong>Matériaux :</strong> {product.materials.join(", ")}</p>
                  <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                    {product.keySpecs.map((spec) => (
                      <div key={spec.label}>
                        <span className="font-medium text-slate-700">{spec.label} :</span>
                        {" "}{spec.value}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-forest-700">
                    {selectedVariant?.price ?? 0} DH
                  </span>

                  <select
                    value={selectedVariant?.id ?? ""}
                    onChange={(e) => {
                      const v = product.variants.find((v) => v.id === e.target.value)
                      if (v) setSelectedVariant(v)
                    }}
                    className="text-sm border border-slate-300 rounded px-3 py-2 bg-white text-slate-700 focus:outline-none focus:border-forest-500"
                  >
                    {product.variants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedVariant?.inStock}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-forest-500 text-forest-700 hover:bg-forest-50 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaShoppingCart />
                    Ajouter au panier
                  </button>

                  <a
                    href={buildProductWhatsAppLink(product, selectedVariant?.name, selectedVariant?.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#1da851] transition-colors text-center"
                  >
                    <FaWhatsapp />
                    Commander sur WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}