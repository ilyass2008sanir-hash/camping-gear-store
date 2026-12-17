import { RiMenu3Line, RiSearchLine, RiShoppingCart2Line } from 'react-icons/ri'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

type HeaderProps = {
  onGalleryClick?: () => void
}

export const Header = ({ onGalleryClick }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems } = useCart()

  const openCart = () => {
    const drawer = document.getElementById('cart-drawer')
    if (!drawer) return
    drawer.classList.remove('translate-x-full')
    drawer.classList.add('translate-x-0')
  }

  const handleNavLinkClick = (href: string) => {
    if (href === '#galerie' && onGalleryClick) {
      setMenuOpen(false)
      onGalleryClick()
    } else if (href === '#galerie') {
      onGalleryClick?.()
    }
  }

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '#produits', label: 'Produits' },
    { href: '#galerie', label: 'Galerie' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center justify-between w-full md:w-auto">
          <h1 className="text-xl md:text-2xl font-bold text-forest-700">Camp'Essentiel</h1>
          <button
            className="md:hidden text-forest-600 hover:text-forest-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            <RiMenu3Line className="text-xl" />
          </button>
        </div>

        <nav className="hidden md:flex md:items-center md:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-700 hover:text-forest-700 transition-colors"
              onClick={(e) => {
                if (link.href === '#galerie') {
                  e.preventDefault()
                  onGalleryClick?.()
                }
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <a href="#produits" className="text-slate-600 hover:text-forest-700" aria-label="Rechercher">
            <RiSearchLine className="text-lg" />
          </a>
          <button
            onClick={openCart}
            className="relative text-slate-600 hover:text-forest-700"
            aria-label="Panier"
          >
            <RiShoppingCart2Line className="text-xl" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-forest-500 text-white text-[10px] font-bold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50" onClick={() => setMenuOpen(false)}>
          <div className="absolute inset-0 bg-slate-900/50" />
          <div
            className="absolute top-16 right-4 bg-white rounded-xl shadow-xl p-6 w-56"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === '#galerie') {
                      e.preventDefault()
                      setMenuOpen(false)
                      onGalleryClick?.()
                    } else {
                      setMenuOpen(false)
                    }
                  }}
                  className="block text-lg font-medium text-forest-800 hover:text-forest-600"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false)
                  openCart()
                }}
                className="block text-lg font-medium text-forest-800 hover:text-forest-600"
              >
                Panier ({totalItems})
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}