import React from "react"
import { Instagram, Mail } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Texte */}
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} TouFakya. Tous droits réservés.</p>

        {/* Réseaux sociaux */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a
            href="https://instagram.com/toufakya"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition-colors"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a href="mailto:ymensoub@gmail.com" className="hover:text-red-500 transition-colors">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
