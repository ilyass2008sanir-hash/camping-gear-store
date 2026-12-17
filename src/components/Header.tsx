import { RiMenu3Line, RiSearchLine } from 'react-icons/ri'
import { useState } from 'react'

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border px-4 py-4 md:px-6 md:py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h1 className="text-2xl font-bold text-forest-700">Camping Gear Co.</h1>
          <button
            className="md:hidden text-forest-600 hover:text-forest-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open mobile menu"
          >
            <RiMenu3Line />
          </button>
        </div>

        <nav className="hidden md:flex md:items-center md:space-x-8">
          <a href="/" className="text-slate-700 hover:text-forest-700 transition-colors">
            Home
          </a>
          <a href="/products" className="text-slate-700 hover:text-forest-700 transition-colors">
            Products
          </a>
          <a href="/about" className="text-slate-700 hover:text-forest-700 transition-colors">
            About
          </a>
          <a href="/contact" className="text-slate-700 hover:text-forest-700 transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center space-x-3 md:space-x-4">
          <button className="text-slate-600 hover:text-slate-800" aria-label="Search">
            <RiSearchLine />
          </button>
          <button className="text-slate-600 hover:text-slate-800 relative" aria-label="Cart">
            <div className="relative">
              <RiMenu3Line />
              <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-forest-500 text-white text-xs">
                0
              </span>
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 md:p-8 w-full max-w-md">
            <nav className="space-y-4">
              <a href="/" className="block text-lg font-medium text-forest-800 hover:text-forest-700">
                Home
              </a>
              <a href="/products" className="block text-lg font-medium text-forest-800 hover:text-forest-700">
                Products
              </a>
              <a href="/about" className="block text-lg font-medium text-forest-800 hover:text-forest-700">
                About
              </a>
              <a href="/contact" className="block text-lg font-medium text-forest-800 hover:text-forest-700">
                Contact
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}