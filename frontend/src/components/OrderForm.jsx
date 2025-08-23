import React from "react"
import { useState } from "react"
import { useCart } from "../context/CartContext"
import { MapPin, Phone, User, Mail, Search } from "lucide-react"
import axios from "axios"

const OrderForm = ({ onBack, subtotal }) => {
  const { cartItems, clearCart } = useCart()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [citySearch, setCitySearch] = useState("")
  const [showCityDropdown, setShowCityDropdown] = useState(false)

  const cities = [
    { name: "El Jadida", deliveryFee: 10, freeDeliveryThreshold: 200 },
    { name: "Casablanca", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Rabat", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Marrakech", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Fès", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Tanger", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Agadir", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Meknès", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Oujda", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Kenitra", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Tétouan", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Safi", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Salé", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Mohammedia", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Khouribga", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Beni Mellal", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Nador", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Settat", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Larache", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Ksar El Kebir", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Khemisset", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Berrechid", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Taourirt", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Ouarzazate", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Tiznit", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Taroudant", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Guelmim", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Laâyoune", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Dakhla", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Al Hoceima", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Chefchaouen", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Ifrane", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Azrou", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Midelt", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Errachidia", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Zagora", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Essaouira", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Ouezzane", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Sidi Kacem", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Sidi Slimane", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Taza", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Boulemane", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Figuig", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Jerada", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Berkane", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Driouch", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Guercif", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Asilah", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Fnideq", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "M'diq", deliveryFee: 35, freeDeliveryThreshold: 500 },
    { name: "Martil", deliveryFee: 35, freeDeliveryThreshold: 500 },
  ]

  const filteredCities = cities.filter((city) => city.name.toLowerCase().includes(citySearch.toLowerCase()))

  const selectedCity = cities.find((city) => city.name === formData.city)
  const deliveryFee = selectedCity && subtotal < selectedCity.freeDeliveryThreshold ? selectedCity.deliveryFee : 0
  const totalPrice = subtotal + deliveryFee

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCitySearch = (e) => {
    setCitySearch(e.target.value)
    setShowCityDropdown(true)
    setFormData((prev) => ({ ...prev, city: "" }))
  }

  const handleCitySelect = (cityName) => {
    setFormData((prev) => ({ ...prev, city: cityName }))
    setCitySearch(cityName)
    setShowCityDropdown(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("[v0] Form submitted, starting validation")
    setIsSubmitting(true)

    if (!formData.name || !formData.phone || !formData.city) {
      alert("Veuillez remplir tous les champs obligatoires")
      setIsSubmitting(false)
      return
    }

    // Préparer les données de la commande
    const orderData = {
      customerInfo: formData,
      items: cartItems,
      pricing: {
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: totalPrice,
      },
      orderDate: new Date().toLocaleString("fr-FR"),
    }

    console.log("[v0] Order data prepared:", orderData)

    try {
      console.log("[v0] Sending WhatsApp message first...")
      await sendOrderEmail(orderData)
      console.log("[v0] WhatsApp message sent successfully")

      console.log("[v0] Now saving order to database...")
      const response = await axios.post("http://localhost:5000/api/orders", orderData)
      console.log("[v0] Order saved to database:", response.data)

      console.log("[v0] Both operations completed successfully, showing confirmation")
      setShowSuccessMessage(true)
      clearCart()

      setTimeout(() => {
        setShowSuccessMessage(false)
        setFormData({ name: "", phone: "", city: "" })
        setCitySearch("")
      }, 5000)
    } catch (error) {
      console.error("[v0] Error processing order:", error)

      let errorMessage = "Erreur lors de l'envoi de la commande. Veuillez réessayer."

      if (error.code === "ECONNREFUSED") {
        errorMessage = "Impossible de se connecter au serveur. Assurez-vous que le serveur backend est démarré."
        console.error("[v0] Backend server is not running on port 5000")
      } else if (error.response) {
        // Server responded with error status
        console.error("[v0] Server error response:", error.response.data)
        errorMessage = error.response.data.message || errorMessage
      } else if (error.request) {
        // Request was made but no response received
        console.error("[v0] No response from server:", error.request)
        errorMessage = "Aucune réponse du serveur. Vérifiez votre connexion internet."
      } else {
        console.error("[v0] Request setup error:", error.message)
      }

      alert(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  const sendOrderEmail = async (orderData) => {
    console.log("[v0] Sending order via WhatsApp with data:", orderData)

    const whatsappMessage = `🛒 *Nouvelle Commande*

👤 *Client:* ${orderData.customerInfo.name}
📞 *Téléphone:* ${orderData.customerInfo.phone}
🏙️ *Ville:* ${orderData.customerInfo.city}

📦 *Produits commandés:*
${orderData.items.map((item) => `• ${item.name} (${item.selectedSize}) x${item.quantity} = ${(item.price * item.quantity).toFixed(2)} DH`).join("\n")}

💰 *Résumé:*
• Sous-total: ${orderData.pricing.subtotal.toFixed(2)} DH
• Livraison: ${orderData.pricing.deliveryFee.toFixed(2)} DH
• *Total: ${orderData.pricing.total.toFixed(2)} DH*

📅 *Date:* ${orderData.orderDate}

Merci pour votre commande ! 🙏`

    const whatsappUrl = `https://wa.me/212644553500?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, "_blank")

    // Simulation d'un délai d'envoi
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("[v0] WhatsApp message process completed")
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Finaliser votre commande</h2>

          {showSuccessMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              <div>
                <p className="font-semibold">Commande validée avec succès !</p>
                <p className="text-sm">Nous vous contacterons bientôt pour confirmer la livraison.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom complet */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline h-4 w-4 mr-2" />
                Nom complet *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Votre nom complet"
              />
            </div>

            {/* Numéro de téléphone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-2" />
                Numéro de téléphone *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="06XXXXXXXX"
              />
            </div>

            {/* Ville */}
            <div className="relative">
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline h-4 w-4 mr-2" />
                Ville *
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="city"
                  name="city"
                  required
                  value={citySearch}
                  onChange={handleCitySearch}
                  onFocus={() => setShowCityDropdown(true)}
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Rechercher votre ville..."
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />

                {showCityDropdown && filteredCities.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredCities.map((city) => (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => handleCitySelect(city.name)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Résumé de la commande */}
            <div className="bg-gray-50 rounded-lg p-6 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé de la commande</h3>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total:</span>
                  <span className="font-medium">{subtotal.toFixed(2)} DH</span>
                </div>

                {selectedCity && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Livraison ({selectedCity.name}):</span>
                    <span className="font-medium">{deliveryFee === 0 ? "Gratuit" : `${deliveryFee} DH`}</span>
                  </div>
                )}

                <div className="border-t pt-2">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">Total à payer:</span>
                    <span className="text-lg font-bold text-red-600">{totalPrice.toFixed(2)} DH</span>
                  </div>
                </div>
              </div>

              {selectedCity && subtotal < selectedCity.freeDeliveryThreshold && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-yellow-800">
                    Ajoutez {(selectedCity.freeDeliveryThreshold - subtotal).toFixed(2)} DH pour bénéficier de la
                    livraison gratuite
                  </p>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <strong>Paiement à la livraison:</strong> Vous paierez {totalPrice.toFixed(2)} DH en espèces lors de
                  la réception de votre commande.
                </p>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Retour au panier
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Envoi en cours..." : "Valider la commande"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default OrderForm
