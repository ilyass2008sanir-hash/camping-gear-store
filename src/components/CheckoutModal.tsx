import { useState, useEffect } from "react"
import { FaWhatsapp, FaTimes } from "react-icons/fa"
import { useCart } from "../context/CartContext"
import { buildOrderWhatsAppLink } from "../data/products"

type CheckoutModalProps = {
  isOpen: boolean
  onClose: () => void
}

type DeliveryInfo = {
  prenom: string
  nom: string
  adresse: string
  telephone?: string
}

export const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const { cartItems, totalPrice, clearCart } = useCart()
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo>({
    prenom: "",
    nom: "",
    adresse: "",
    telephone: "",
  })
  const [shippingMethod, setShippingMethod] = useState<"express" | "standard">("standard")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const subtotal = totalPrice
  const shippingCost = shippingMethod === "express" ? 20 : 0
  const total = subtotal + shippingCost

  const shippingOptions = [
    { id: "standard", name: "Livraison Standard", time: "4 jours", cost: 0 },
    { id: "express", name: "Livraison Express", time: "2 jours", cost: 20 },
  ]

  useEffect(() => {
    if (!isOpen) {
      setDeliveryInfo({ prenom: "", nom: "", adresse: "", telephone: "" })
      setShippingMethod("standard")
      setShowConfirmation(false)
    }
  }, [isOpen])

  const handleInputChange = (field: keyof DeliveryInfo, value: string) => {
    setDeliveryInfo((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (!deliveryInfo.prenom || !deliveryInfo.nom || !deliveryInfo.adresse) {
      return
    }
    setShowConfirmation(true)
  }

  const handleWhatsAppOrder = () => {
    const whatsappLink = buildOrderWhatsAppLink(
      cartItems.map((it) => ({
        name: it.name,
        variantName: it.variantName,
        quantity: it.quantity,
        price: it.price,
      })),
      deliveryInfo,
      shippingMethod,
      total
    )
    window.open(whatsappLink, "_blank")
    clearCart()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 pb-20 px-4 bg-black/50">
        <div className="relative bg-card rounded-xl max-w-2xl w-full mx-auto shadow-xl border border-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 text-xl"
            aria-label="Fermer"
          >
            <FaTimes />
          </button>

          {showConfirmation ? (
            <div className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Commande confirmée</h2>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <h3 className="font-medium text-green-800 mb-2">Merci pour votre commande !</h3>
                <p className="text-green-700 text-sm">Vos informations ont été enregistrées.</p>
              </div>

              <div className="space-y-3 mb-6">
                <h3 className="text-lg font-semibold text-foreground">Détails de la commande</h3>
                <div className="border border-border rounded-lg p-4 space-y-2">
                  <div>
                    <strong>Client :</strong> {deliveryInfo.prenom} {deliveryInfo.nom}
                  </div>
                  <div>
                    <strong>Adresse :</strong> {deliveryInfo.adresse}
                  </div>
                  {deliveryInfo.telephone && (
                    <div>
                      <strong>Téléphone :</strong> {deliveryInfo.telephone}
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Récapitulatif</h3>
                <div className="space-y-2">
                  {cartItems.map((item, i) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>{item.price * item.quantity} DH</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Sous-total</span>
                  <span>{subtotal} DH</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    {shippingMethod === "express" ? "Livraison Express" : "Livraison Standard"}
                  </span>
                  <span>{shippingCost} DH</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-forest-700 mt-2">
                  <span>Total</span>
                  <span>{total} DH</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 text-sm"
                >
                  Modifier
                </button>
                <button
                  onClick={handleWhatsAppOrder}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#1da851] transition-colors text-sm"
                >
                  <FaWhatsapp />
                  Envoyer sur WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 max-h-[80vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-foreground mb-6">Valider la commande</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Coordonnées de livraison</h3>
                  <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Prénom *</label>
                        <input
                          type="text"
                          value={deliveryInfo.prenom}
                          onChange={(e) => handleInputChange("prenom", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                          placeholder="Prénom"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nom *</label>
                        <input
                          type="text"
                          value={deliveryInfo.nom}
                          onChange={(e) => handleInputChange("nom", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                          placeholder="Nom"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Adresse complète *</label>
                      <input
                        type="text"
                        value={deliveryInfo.adresse}
                        onChange={(e) => handleInputChange("adresse", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                        placeholder="Ville, quartier / rue / numéro"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone (optionnel)</label>
                      <input
                        type="tel"
                        value={deliveryInfo.telephone}
                        onChange={(e) => handleInputChange("telephone", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                        placeholder="WhatsApp si souhaité"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Mode de livraison</h3>
                  <div className="space-y-3">
                    {shippingOptions.map((option) => (
                      <div
                        key={option.id}
                        onClick={() => setShippingMethod(option.id as "express" | "standard")}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          shippingMethod === option.id
                            ? "border-forest-500 bg-forest-50"
                            : "border-slate-300 hover:border-slate-400"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              checked={shippingMethod === option.id}
                              onChange={() => setShippingMethod(option.id as "express" | "standard")}
                              className="h-4 w-4 text-forest-500"
                            />
                            <div>
                              <div className="font-medium text-foreground">{option.name}</div>
                              <div className="text-sm text-slate-500">{option.time}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            {option.cost === 0 ? (
                              <span className="font-medium text-green-600">Gratuit</span>
                            ) : (
                              <span className="font-medium text-forest-700">{option.cost} DH</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-sm text-slate-600 mb-1">
                    <span>Articles</span>
                    <span>{cartItems.reduce((sum, i) => sum + i.quantity, 0)} articles</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600 mb-1">
                    <span>Sous-total</span>
                    <span>{subtotal} DH</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600 mb-1">
                    <span>Livraison</span>
                    <span>{shippingCost} DH</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-forest-700 mt-2">
                    <span>Total</span>
                    <span>{total} DH</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!deliveryInfo.prenom || !deliveryInfo.nom || !deliveryInfo.adresse}
                  className="w-full py-3 rounded-lg bg-forest-500 text-white font-semibold hover:bg-forest-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  Valider la commande
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}