import React from "react"
import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { productsData } from "../data/products"
import { Star, ShoppingCart, ArrowLeft, Plus, Minus } from "lucide-react"

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(0)

  const product = productsData.find((p) => p.id === Number.parseInt(id))

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h2>
          <button
            onClick={() => navigate("/")}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    )
  }

  const currentSize = product.sizes[selectedSize]
  const currentPrice = currentSize.price
  const currentOriginalPrice = currentSize.originalPrice

  const handleAddToCart = () => {
    const productWithSize = {
      ...product,
      selectedSize: currentSize.weight,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
    }
    addToCart(productWithSize, quantity)
    // Animation feedback
    const button = document.getElementById("add-to-cart-btn")
    button.classList.add("animate-pulse")
    setTimeout(() => {
      button.classList.remove("animate-pulse")
    }, 1000)
  }

  const incrementQuantity = () => setQuantity((prev) => prev + 1)
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1))

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-red-600 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Retour
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
              <img
                src={product.images ? product.images[selectedImage] : product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 ${
                      selectedImage === index ? "border-red-600" : "border-gray-200"
                    }`}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews} avis)</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Choisir la quantité:</h3>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(index)}
                    className={`p-4 border-2 rounded-lg text-center transition-all ${
                      selectedSize === index
                        ? "border-red-600 bg-red-50 text-red-600"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold">{size.weight}</div>
                    <div className="text-sm text-gray-600 mt-1">{size.price} DH</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-red-600">{currentPrice} DH</span>
              {currentOriginalPrice && (
                <span className="text-xl text-gray-500 line-through">{currentOriginalPrice} DH</span>
              )}
              {product.discount && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-semibold">
                  -{product.discount}% OFF
                </span>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {product.benefits && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Bienfaits</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {product.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.nutritionInfo && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Informations nutritionnelles</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {Object.entries(product.nutritionInfo).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="capitalize">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-lg font-medium">Quantité:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={decrementQuantity} className="p-2 hover:bg-gray-100 transition-colors">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button onClick={incrementQuantity} className="p-2 hover:bg-gray-100 transition-colors">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                id="add-to-cart-btn"
                onClick={handleAddToCart}
                className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>
                  Ajouter au panier ({currentSize.weight}) - {(currentPrice * quantity).toFixed(2)} DH
                </span>
              </button>
            </div>

            {/* Product Features */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">🌱</span>
                  <span className="text-sm text-gray-600">100% Naturel</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">🚚</span>
                  <span className="text-sm text-gray-600">Livraison rapide</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">⭐</span>
                  <span className="text-sm text-gray-600">Qualité premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
