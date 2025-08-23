import mongoose from "mongoose"

const produitSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prix: { type: Number, required: true },
  quantite: { type: Number, required: true },
  taille: { type: String, required: true },
})

const orderSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
    },
    ville: {
      type: String,
      required: true,
      trim: true,
    },
    numTel: {
      type: String,
      required: true,
      trim: true,
    },
    produitCommande: [produitSchema],
  },
  {
    timestamps: { createdAt: "dateCommande", updatedAt: false },
  },
)

export default mongoose.model("Order", orderSchema)
