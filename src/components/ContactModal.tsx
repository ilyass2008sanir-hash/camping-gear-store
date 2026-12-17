import { FiMail, FiPhone, FiMapPin, FiX } from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"

export const ContactModal = () => {
  const contactInfo = {
    phone: "+212 708-211008",
    email: "campusessentiel.contact@gmail.com",
    location: "Rabat & Casablanca, Maroc / Livraison partout",
    whatsapp: "https://wa.me/212708211008",
  }

  const closeModal = () => {
    document.getElementById("contact-modal")?.classList.add("hidden")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm hidden"
      id="contact-modal"
      onClick={closeModal}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 text-xl"
          onClick={closeModal}
          aria-label="Fermer la fenêtre de contact"
        >
          <FiX />
        </button>

        <h2 className="text-2xl font-bold text-foreground mb-6">Contact & Commande</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FiMapPin className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">Localisation</h3>
                <p className="text-slate-600">{contactInfo.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiPhone className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">Téléphone</h3>
                <p className="text-slate-600">{contactInfo.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FiMail className="h-5 w-5 text-forest-500 mt-1" />
              <div>
                <h3 className="font-medium text-foreground">E-mail</h3>
                <p className="text-slate-600">{contactInfo.email}</p>
              </div>
            </div>

            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 px-5 bg-[#25D366] text-white rounded-lg hover:bg-[#1da851] transition-colors font-semibold"
            >
              <FaWhatsapp className="text-lg" />
              Commander sur WhatsApp
            </a>
          </div>

          <div className="md:border-l border-slate-200 md:pl-8">
            <h3 className="text-lg font-semibold mb-4 text-forest-700">Comment commander</h3>
            <ol className="space-y-3 list-decimal list-inside text-slate-600">
              <li>Ajoutez vos articles au panier</li>
              <li>Cliquez sur « Commander sur WhatsApp »</li>
              <li>Votre récapitulatif s'affiche automatiquement dans WhatsApp</li>
              <li>Envoyez le message à notre équipe</li>
              <li>Nous confirmons le paiement et la livraison</li>
            </ol>

            <div className="mt-8 space-y-1">
              <p className="text-sm text-slate-500">
                <strong>Horaires :</strong> 9h - 18h (GMT+1), 7j/7
              </p>
              <p className="text-sm text-slate-500">
                <strong>Livraison :</strong> gratuite dès 500 DH d'achat
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
