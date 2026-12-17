import { FiMail, FiPhone, FiMapPin } from "react-icons/fi"

export const Footer = () => {
  const contactInfo = {
    name: "Camping Gear Co.",
    phone: "+212 708-211008",
    email: "hello@campinggear.co",
    location: "Rabat & Casablanca, Morocco / Nationwide",
    whatsapp: "https://wa.me/212708211008",
  }

  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{contactInfo.name}</h3>
            <p className="text-sm text-slate-400 mb-2">{contactInfo.location}</p>
            <p className="text-sm text-slate-400 mb-2">
              <FiPhone className="mr-2" />
              {contactInfo.phone}
            </p>
            <p className="text-sm text-slate-400 mb-2">
              <FiMail className="mr-2" />
              {contactInfo.email}
            </p>
            <a
              href={contactInfo.whatsapp}
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white"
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
              WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Home</li>
              <li>Products</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Shelters & Tents</li>
              <li>Camp Kitchen & Stoves</li>
              <li>Lighting & Power</li>
              <li>Navigation & Multi-Tools</li>
              <li>Packs & Sleep Systems</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-sm text-slate-400 mb-4">
              Sign up for gear tips, new arrivals, and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 border border-slate-600 rounded-l bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:border-forest-500"
              />
              <button
                className="px-4 py-2 bg-forest-500 text-white rounded-r hover:bg-forest-600 transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Camping Gear Co. All rights reserved.
        </div>
      </div>
    </footer>
  )
}