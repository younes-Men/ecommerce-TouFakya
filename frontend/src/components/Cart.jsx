import React from "react"

import { useState } from "react"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react"
import OrderForm from "./OrderForm"

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()
  const [showOrderForm, setShowOrderForm] = useState(false)

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Votre panier est vide</h2>
          <p className="text-gray-600 mb-8">Découvrez nos délicieux fruits secs et commencez vos achats</p>
          <Link
            to="/"
            className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Continuer les achats
          </Link>
        </div>
      </div>
    )
  }

  if (showOrderForm) {
    return <OrderForm onBack={() => setShowOrderForm(false)} subtotal={getTotalPrice()} />
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mon Panier</h1>
          <button onClick={clearCart} className="text-red-600 hover:text-red-700 font-medium transition-colors">
            Vider le panier
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              console.log("[v0] Cart item data:", item)
              return (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <Link
                        to={`/product/${item.id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-red-600 transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="text-red-600 font-bold mt-2">
                        {typeof item.price === "number"
                          ? item.price.toFixed(2)
                          : (Number.parseFloat(String(item.price).replace(/[^\d.]/g, "")) || 0).toFixed(2)}{" "}
                        DH
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-4 py-2 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="p-2 text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-gray-600">Sous-total:</span>
                    <span className="text-lg font-bold text-gray-900">
                      {(
                        (typeof item.price === "number"
                          ? item.price
                          : Number.parseFloat(String(item.price).replace(/[^\d.]/g, "")) || 0) *
                        (Number.parseInt(item.quantity) || 0)
                      ).toFixed(2)}{" "}
                      DH
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Résumé de la commande</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total:</span>
                  <span className="font-medium">{getTotalPrice().toFixed(2)} DH</span>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">Total:</span>
                    <span className="text-lg font-bold text-red-600">{getTotalPrice().toFixed(2)} DH</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Paiement à la livraison</strong>
                  <br />
                  Les frais de livraison seront calculés selon votre ville lors de la validation.
                </p>
              </div>

              <button
                onClick={() => setShowOrderForm(true)}
                className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors transform hover:scale-105 mb-4"
              >
                Valider la commande
              </button>

              <Link
                to="/"
                className="block w-full text-center text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Continuer les achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

