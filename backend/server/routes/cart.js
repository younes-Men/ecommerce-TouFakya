import express from "express"
import Cart from "../models/Cart.js"

const router = express.Router()

// Get cart by session ID
router.get("/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params

    let cart = await Cart.findOne({ sessionId })

    if (!cart) {
      cart = new Cart({ sessionId, items: [] })
      await cart.save()
    }

    res.json({ success: true, cart: cart.items })
  } catch (error) {
    console.error("Erreur lors de la récupération du panier:", error)
    res.status(500).json({ success: false, message: "Erreur serveur" })
  }
})

// Save cart for session ID
router.post("/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params
    const { cart } = req.body

    await Cart.findOneAndUpdate({ sessionId }, { items: cart }, { upsert: true, new: true })

    res.json({ success: true, message: "Panier sauvegardé" })
  } catch (error) {
    console.error("Erreur lors de la sauvegarde du panier:", error)
    res.status(500).json({ success: false, message: "Erreur serveur" })
  }
})

export default router
