import { FiMail, FiPhone, FiMapPin } from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12" id="contact">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Camp'Essentiel</h3>
            <p className="text-sm text-slate-400 mb-2">
              <FiMapPin className="inline mr-2" />
              Rabat & Casablanca, Maroc
            </p>
            <p className="text-sm text-slate-400 mb-2">
              <FiPhone className="inline mr-2" />
              +212 708-211008
            </p>
            <p className="text-sm text-slate-400 mb-4">
              <FiMail className="inline mr-2" />
              <a href="mailto:campusessentiel.contact@gmail.com" className="hover:text-white transition-colors">
                campusessentiel.contact@gmail.com
              </a>
            </p>
            <a
              href="https://wa.me/212708211008"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 px-4 bg-[#25D366] text-white rounded-lg hover:bg-[#1da851] transition-colors text-sm font-semibold"
            >
              <FaWhatsapp />
              Commander sur WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/" className="hover:text-white">Accueil</a></li>
              <li><a href="#produits" className="hover:text-white">Produits</a></li>
              <li><a href="#galerie" className="hover:text-white">Galerie</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Catégories</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Couchage & Tente</li>
              <li>Éclairage & Outils</li>
              <li>Trekking & Protection</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Commander</h3>
            <p className="text-sm text-slate-400 mb-4">
              Ajoutez au panier puis commandez en un clic sur WhatsApp. Livraison gratuite dès 500 DH.
            </p>
            <p className="text-sm text-slate-400">
              Horaires : 9h - 18h (GMT+1), 7j/7
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Camp'Essentiel. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
