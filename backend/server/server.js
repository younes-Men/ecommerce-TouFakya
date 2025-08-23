import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import orderRoutes from "./routes/orders.js"
import cartRoutes from "./routes/cart.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/toufakya-ecommerce"

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB")
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error)
  })

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/orders", orderRoutes)
app.use("/api/cart", cartRoutes)

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`🗄️ Using MongoDB for data storage`)
})
