import { FiShoppingCart, FiX } from "react-icons/fi"
import { useCart } from "../context/CartContext"

export const CartDrawer = () => {
  const { cartItems, totalItems, totalPrice, removeItem, clearCart } = useCart()

  return (
    <div className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl transform translate-x-full transition-transform duration-300 ease-in-out" id="cart-drawer">
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-xl font-bold text-foreground">Shopping Cart</h2>
          <button
            className="text-slate-500 hover:text-slate-800 text-xl"
            onClick={() => document.getElementById("cart-drawer")?.classList.remove("translate-x-0")}
            aria-label="Close cart"
          >
            <FiX />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-slate-500">
            Your cart is empty
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border-b border-border pb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{item.name}</h3>
                  <p className="text-sm text-slate-600">{item.variantName}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-slate-500 hover:text-slate-800"
                    >
                      <FiX />
                    </button>
                    <span className="text-lg font-bold">${item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}

            <div className="border-t border-b py-4">
              <div className="flex justify-between text-lg font-medium mb-2">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-forest-700">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => clearCart()}
                className="flex-1 py-3 border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Clear Cart
              </button>
              <button
                onClick={() => {
                  document.getElementById("cart-drawer")?.classList.remove("translate-x-0")
                  document.getElementById("contact-modal")?.classList.remove("hidden")
                }}
                className="flex-1 py-3 bg-forest-500 text-white hover:bg-forest-600"
              >
                Checkout via WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}