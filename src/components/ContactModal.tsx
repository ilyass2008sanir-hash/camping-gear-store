import { FiMail, FiPhone, FiMapPin, FiX } from "react-icons/fi"
import { useState } from "react"

export const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false)

  const contactInfo = {
    name: "Camping Gear Co.",
    phone: "+212 708-211008",
    email: "hello@campinggear.co",
    location: "Rabat & Casablanca, Morocco / Nationwide",
    whatsapp: "https://wa.me/212708211008",
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm ${
        isOpen ? "block" : "hidden"
      }`}
      id="contact-modal"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] p-6 md:p-8">
        <button
          className="absolute top-2 right-2 text-slate-500 hover:text-slate-800 text-xl"
          onClick={() => setIsOpen(false)}
          aria-label="Close contact modal"
        >
          <FiX />
        </button>

        <h2 className="text-2xl font-bold text-foreground mb-6">Contact & Support</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FiMapPin className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">Location</h3>
                <p className="text-slate-600">{contactInfo.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiPhone className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">Phone</h3>
                <p className="text-slate-600">{contactInfo.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiMail className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">Email</h3>
                <p className="text-slate-600">{contactInfo.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <button
                onClick={() => window.open(contactInfo.whatsapp, "_blank")}
                className="flex items-center gap-2 py-2 px-4 bg-forest-500 text-white rounded-lg hover:bg-forest-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                WhatsApp Order
              </button>
            </div>
          </div>

          <div className="border-l border-slate-200 pl-8">
            <h3 className="text-lg font-semibold mb-4 text-forest-700">How to Order</h3>
            <ol className="space-y-3 list-decimal list-inside text-slate-600">
              <li>Add items to your cart</li>
              <li>Click "Checkout via WhatsApp"</li>
              <li>Your order details will auto-populate in WhatsApp</li>
              <li>Confirm and send to our team</li>
              <li>We'll confirm payment and arrange delivery</li>
            </ol>

            <div className="mt-8">
              <p className="text-sm text-slate-500">
                <strong>Business Hours:</strong> 9 AM - 6 PM GMT+1
              </p>
              <p className="text-sm text-slate-500">
                <strong>Shipping:</strong> Free on orders over 500 MAD
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}