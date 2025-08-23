import express from "express"
import Order from "../models/Order.js"

const router = express.Router()

// Create new order
router.post("/", async (req, res) => {
  try {
    const { customerInfo, items } = req.body

    // Validate required fields
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.city) {
      return res.status(400).json({
        success: false,
        message: "Nom, téléphone et ville sont obligatoires",
      })
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Au moins un article est requis",
      })
    }

    const produitCommande = items.map((item) => ({
      nom: item.name,
      prix: item.price,
      quantite: item.quantity,
      taille: item.selectedSize,
    }))

    const newOrder = new Order({
      nom: customerInfo.name,
      ville: customerInfo.city,
      numTel: customerInfo.phone,
      produitCommande: produitCommande,
    })

    const savedOrder = await newOrder.save()

    console.log(`✅ New order created: ${savedOrder._id}`)

    res.status(201).json({
      success: true,
      message: "Commande créée avec succès",
      order: savedOrder,
    })
  } catch (error) {
    console.error("❌ Error creating order:", error)
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création de la commande",
      error: error.message,
    })
  }
})

// Get all orders (for admin purposes)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ dateCommande: -1 }).limit(100)

    res.json({
      success: true,
      orders: orders,
    })
  } catch (error) {
    console.error("❌ Error fetching orders:", error)
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des commandes",
      error: error.message,
    })
  }
})

// Get order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Commande non trouvée",
      })
    }

    res.json({
      success: true,
      order: order,
    })
  } catch (error) {
    console.error("❌ Error fetching order:", error)
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de la commande",
      error: error.message,
    })
  }
})

export default router
