import React from "react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { Search, ShoppingCart, Menu, X } from "lucide-react"
import Logo from "../images/Logo.png"

const Header = () => {
  const { getTotalItems } = useCart()
  const [searchQuery, setSearchQuery] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Barre d'information livraison */}
      <div className="bg-red-600 text-white text-center text-sm py-2 px-4">
        Livraison à domicile à El Jadida : <span className="font-semibold">10 Dhs</span> (livraison gratuite à partir de
        200DH) / Frais de livraison hors El Jadida : <span className="font-semibold">35 Dhs</span>(Livraison gratuite à
        partir de 500DH)
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 flex items-center justify-center">
              <img src={Logo} className="w-12 h-12 rounded-full object-cover" alt="Logo" />
            </div>
            <span className="text-xl font-bold text-gray-900">TouFakya</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Rechercher des fruits secs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-red-600 transition-colors">
              Accueil
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-red-600 transition-colors">
              À propos
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-red-600 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-700">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="mb-4 relative">
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="py-2 text-gray-700 hover:text-red-600 transition-colors">
                Accueil
              </Link>

              <Link to="/about" className="py-2 text-gray-700 hover:text-red-600 transition-colors">
                À propos
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
