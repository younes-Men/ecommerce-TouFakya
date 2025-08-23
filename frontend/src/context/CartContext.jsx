import React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [sessionId, setSessionId] = useState("")

  useEffect(() => {
    let storedSessionId = localStorage.getItem("toufakya-session")
    if (!storedSessionId) {
      storedSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem("toufakya-session", storedSessionId)
    }
    setSessionId(storedSessionId)
  }, [])

  useEffect(() => {
    if (sessionId) {
      loadCartFromServer()
    }
  }, [sessionId])

  useEffect(() => {
    if (sessionId && cartItems.length >= 0) {
      saveCartToServer()
    }
  }, [cartItems, sessionId])

  const loadCartFromServer = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/cart/${sessionId}`)
      if (response.data.success) {
        setCartItems(response.data.cart)
      }
    } catch (error) {
      console.error("Erreur lors du chargement du panier:", error)
    }
  }

  const saveCartToServer = async () => {
    try {
      await axios.post(`http://localhost:5000/api/cart/${sessionId}`, {
        cart: cartItems,
      })
    } catch (error) {
      console.error("Erreur lors de la sauvegarde du panier:", error)
    }
  }

  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      // Create unique key combining product id and selected size
      const uniqueKey = `${product.id}-${product.selectedSize || "default"}`
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.selectedSize === product.selectedSize,
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && item.selectedSize === product.selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      // Add unique key for cart management
      return [...prevItems, { ...product, quantity, uniqueKey }]
    })
  }

  const removeFromCart = (productId, selectedSize) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === productId && item.selectedSize === selectedSize)),
    )
  }

  const updateQuantity = (productId, quantity, selectedSize) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize)
      return
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId && item.selectedSize === selectedSize ? { ...item, quantity } : item,
      ),
    )
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const itemPrice =
        typeof item.price === "number"
          ? item.price
          : Number.parseFloat(String(item.price || "0").replace(/[^\d.]/g, "")) || 0
      const itemQuantity = Number.parseInt(item.quantity) || 0

      return total + itemPrice * itemQuantity
    }, 0)
  }

  const clearCart = () => {
    setCartItems([])
    if (sessionId) {
      saveCartToServer()
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalItems,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
