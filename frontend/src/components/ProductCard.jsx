// import React from "react"
// import { Link } from "react-router-dom"
// import { useCart } from "../context/CartContext"
// import { ShoppingCart, Star } from "lucide-react"

// const ProductCard = ({ product }) => {
//   const { addToCart } = useCart()

//   const handleAddToCart = (e) => {
//     e.preventDefault()
//     e.stopPropagation()
//     const kiloOption = product.sizes?.find((size) => size.weight === "1kg")
//     if (kiloOption) {
//       const productWithSize = {
//         ...product,
//         id: `${product.id}-1kg`,
//         selectedSize: "1kg",
//         price: kiloOption.price,
//         originalPrice: kiloOption.originalPrice,
//       }
//       addToCart(productWithSize)
//     } else {
//       // Fallback to first available size if 1kg not found
//       const firstSize = product.sizes?.[0]
//       if (firstSize) {
//         const productWithSize = {
//           ...product,
//           id: `${product.id}-${firstSize.weight}`,
//           selectedSize: firstSize.weight,
//           price: firstSize.price,
//           originalPrice: firstSize.originalPrice,
//         }
//         addToCart(productWithSize)
//       }
//     }
//   }

//   // Récupération du prix par kilo
//   const kiloOption = product.sizes?.find((size) => size.weight === "1kg")
//   const kiloPrice = kiloOption ? kiloOption.price : null
//   const kiloOriginalPrice = kiloOption?.originalPrice || null

//   return (
//     <Link to={`/product/${product.id}`} className="group">
//       <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//         <div className="relative overflow-hidden">
//           <img
//             src={product.image || "/placeholder.svg"}
//             alt={product.name}
//             className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
//           />
//         </div>

//         <div className="p-4">
//           <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
//             {product.name}
//           </h3>

//           <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

//           <div className="flex items-center mb-3">
//             <div className="flex items-center">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className={`h-4 w-4 ${i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
//                 />
//               ))}
//             </div>
//             <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
//           </div>

//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               {kiloPrice && (
//                 <>
//                   <span className="text-xl font-bold text-red-600">{kiloPrice} DH/kg</span>
//                 </>
//               )}
//             </div>

//             <button
//               onClick={handleAddToCart}
//               className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors transform hover:scale-105"
//             >
//               <ShoppingCart className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default ProductCard
import React from "react"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { ShoppingCart, Star } from "lucide-react"

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const kiloOption = product.sizes?.find((size) => size.weight === "1kg")
    if (kiloOption) {
      const productWithSize = {
        ...product,
        selectedSize: "1kg",
        price: kiloOption.price,
        originalPrice: kiloOption.originalPrice,
      }
      addToCart(productWithSize, 1)
    } else {
      // Fallback to first available size if 1kg not found
      const firstSize = product.sizes?.[0]
      if (firstSize) {
        const productWithSize = {
          ...product,
          selectedSize: firstSize.weight,
          price: firstSize.price,
          originalPrice: firstSize.originalPrice,
        }
        addToCart(productWithSize, 1)
      }
    }
  }

  // Récupération du prix par kilo
  const kiloOption = product.sizes?.find((size) => size.weight === "1kg")
  const kiloPrice = kiloOption ? kiloOption.price : null
  const kiloOriginalPrice = kiloOption?.originalPrice || null

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative overflow-hidden">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
            {product.name}
          </h3>

          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {kiloPrice && (
                <>
                  <span className="text-xl font-bold text-red-600">{kiloPrice} DH/kg</span>
                </>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors transform hover:scale-105"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
