import { FiShoppingCart, FiX } from "react-icons/fi"
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri"
import { products } from "../data/products"
import { useCart } from "../context/CartContext"
import { useState } from "react"

export const ProductQuickView = ({ productId }: { productId: string }) => {
  const product = products.find((p) => p.id === productId)
  if (!product) return null

  const { addToCart } = useCart()
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || null)
  const [currentAngle, setCurrentAngle] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const addToCartHandler = () => {
    if (selectedVariant) {
      addToCart({
        productId: product.id,
        variantId: selectedVariant.id,
        quantity,
        name: product.name,
        price: selectedVariant.price,
        image: product.images[currentAngle].url,
        variantName: selectedVariant.name,
      })
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm hidden" id="quick-view-modal">
      <div className="relative bg-white rounded-2xl max-w-4xl w-full h-[90vh] p-6 md:p-8">
        <button
          className="absolute top-2 right-2 text-slate-500 hover:text-slate-800 text-xl"
          onClick={() => document.getElementById("quick-view-modal")?.classList.add("hidden")}
          aria-label="Close"
        >
          <FiX />
        </button>

        <div className="flex h-full gap-6 md:gap-8">
          {/* Image Carousel */}
          <div className="w-1/2 flex-1">
            <div className="relative h-full">
              <img
                src={product.images[currentAngle].url}
                alt={product.images[currentAngle].alt}
                className="w-full h-full object-cover rounded-lg"
              />

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentAngle(idx)}
                    className={`w-3 h-3 rounded-full bg-white/70 hover:bg-white/90 transition-colors ${
                      currentAngle === idx ? "bg-white" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="absolute bottom-4 right-4 flex space-x-4">
                <button
                  onClick={() => setCurrentAngle((prev) => (prev - 1 + product.images.length) % product.images.length)}
                  className="p-2 bg-white/80 hover:bg-white/90 rounded-full"
                >
                  <RiArrowDownSLine />
                </button>
                <button
                  onClick={() => setCurrentAngle((prev) => (prev + 1) % product.images.length)}
                  className="p-2 bg-white/80 hover:bg-white/90 rounded-full"
                >
                  <RiArrowUpSLine />
                </button>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 w-1/2 overflow-y-auto space-y-6">
            <h2 className="text-3xl font-bold text-foreground">{product.name}</h2>
            <p className="text-lg text-forest-500 font-medium">{product.tagline}</p>
            <p className="text-slate-600 text-base line-clamp-4">{product.description}</p>

            <div className="space-y-4">
              <div className="border-t border-b py-4">
                <h3 className="text-lg font-semibold mb-2">Key Specs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.keySpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between text-slate-500">
                      <span>{spec.label}:</span>
                      <span>{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-b py-4">
                <h3 className="text-lg font-semibold mb-2">What's Included</h3>
                <ul className="space-y-1 text-slate-600">
                  {product.whatInBox.map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-b py-4">
                <h3 className="text-lg font-semibold mb-2">Care Tips</h3>
                <ul className="space-y-1 text-slate-600">
                  {product.careTips.map((tip) => (
                    <li key={tip} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Choose Variant</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-3 rounded-lg border border-slate-300 text-slate-700 transition-colors ${
                        selectedVariant?.id === variant.id
                          ? "bg-forest-500 text-white"
                          : "hover:bg-slate-100"
                      }`}
                    >
                      <div className="font-medium">{variant.name}</div>
                      <div className="text-sm text-slate-500">${variant.price}</div>
                      <div className={`text-xs ${variant.inStock ? "text-green-600" : "text-red-600"}`}>{variant.inStock ? "In Stock" : "Out of Stock"}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-slate-700">Quantity</label>
                  <div className="flex items-center gap-2 border border-slate-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      className="p-2 text-slate-600 hover:bg-slate-100"
                    >
                      <FiX />
                    </button>
                    <span className="font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity((prev) => prev + 1)}
                      className="p-2 text-slate-600 hover:bg-slate-100"
                    >
                      <FiShoppingCart />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="text-2xl font-bold text-forest-700">
                    ${selectedVariant?.price * quantity || 0}
                  </div>
                  <button
                    onClick={addToCartHandler}
                    disabled={!selectedVariant?.inStock}
                    className="w-full py-3 bg-forest-500 text-white rounded-lg font-semibold hover:bg-forest-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}