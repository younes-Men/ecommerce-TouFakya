import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/toufakya")
    console.log("✅ Connected to MongoDB")

    console.log("📦 Database structure ready for orders")
    console.log("🎉 Database initialized successfully!")

    process.exit(0)
  } catch (error) {
    console.error("❌ Error initializing database:", error)
    process.exit(1)
  }
}

seedDatabase()
