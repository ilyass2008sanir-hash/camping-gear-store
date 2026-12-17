import { FaWhatsapp } from "react-icons/fa"
import { FiShoppingCart, FiX } from "react-icons/fi"
import { useCart } from "../context/CartContext"
import { buildCartWhatsAppLink } from "../data/products"

export const CartDrawer = () => {
  const { cartItems, totalItems, totalPrice, removeItem, clearCart } = useCart()

  const closeCart = () => {
    const drawer = document.getElementById("cart-drawer")
    drawer?.classList.add("translate-x-full")
    drawer?.classList.remove("translate-x-0")
  }

  const whatsappHref =
    cartItems.length > 0
      ? buildCartWhatsAppLink(
          cartItems.map((it) => ({
            name: it.name,
            variantName: it.variantName,
            quantity: it.quantity,
            price: it.price,
            currency: "DH",
          }))
        )
      : "#"

  return (
    <div className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl translate-x-full transition-transform duration-300 ease-in-out" id="cart-drawer">
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-xl font-bold text-foreground">Panier</h2>
          <button
            className="text-slate-500 hover:text-slate-800 text-xl"
            onClick={closeCart}
            aria-label="Fermer le panier"
          >
            <FiX />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 gap-3 px-6 text-center">
            <FiShoppingCart className="text-3xl" />
            <p>Votre panier est vide</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-start gap-3 border-b border-border pb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-foreground text-sm leading-snug">{item.name}</h3>
                  <p className="text-xs text-slate-500">{item.variantName}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-slate-500">Qté : {item.quantity}</span>
                    <span className="font-bold text-forest-700">
                      {item.price * item.quantity} DH
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-1 text-slate-400 hover:text-red-500"
                  aria-label={`Retirer ${item.name}`}
                >
                  <FiX />
                </button>
              </div>
            ))}

            <div className="border-y border-border py-4">
              <div className="flex justify-between text-sm text-slate-600 mb-1">
                <span>Articles</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-forest-700">
                <span>Total</span>
                <span>{totalPrice} DH</span>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#1da851] transition-colors"
            >
              <FaWhatsapp className="text-lg" />
              Commander sur WhatsApp
            </a>

            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="flex-1 py-2.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 text-sm"
              >
                Vider le panier
              </button>
              <button
                onClick={closeCart}
                className="flex-1 py-2.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 text-sm"
              >
                Continuer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
