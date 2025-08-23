import mongoose from "mongoose"

const cartSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
    },
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        image: String,
        quantity: Number,
        selectedSize: String,
      },
    ],
  },
  {
    timestamps: true,
  },
)

export default mongoose.model("Cart", cartSchema)
