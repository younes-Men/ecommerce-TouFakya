import React from "react"
import amandeImg from "../images/Amonde.jpg"
import medjoolImg from "../images/Medjool.jpg"
import noixImg from "../images/noix.jpg"
import raisinsSecsImg from "../images/raisin-sec.jpg"
import cajouImg from "../images/cajou.jpg"
import pistacheImg from "../images/pistache.jpg"
import melangeImg from "../images/mélange.png"

export const productsData = [
  {
    id: 1,
    name: "Amandes Premium - اللوز",
    description:
      "Amandes croquantes de qualité supérieure, au goût doux et naturel. Parfaites pour un encas sain ou pour apporter une touche savoureuse à vos recettes.",
    sizes: [
      { weight: "250g", price: 35 },
      { weight: "500g", price: 70 },
      { weight: "1kg", price: 140 },
    ],
    discount: 10,
    category: "nuts",
    rating: 4.8,
    reviews: 124,
    image: amandeImg,

    isNew: false,
    benefits: [
      "Riche en vitamine E et magnésium",
      "Source de protéines végétales",
      "Aide à réduire le cholestérol",
      "Parfait pour les collations saines",
    ],
    nutritionInfo: {
      calories: "579 kcal/100g",
      protéines: "21g",
      lipides: "50g",
      glucides: "22g",
      fibres: "12g",
    },
  },
  {
    id: 2,
    name: "Dattes Medjool - تمر المجهول",
    description:
      "Dattes Medjool charnues et sucrées, à la texture fondante et gourmande. Idéales pour un regain d’énergie naturel ou pour enrichir vos desserts.",
    sizes: [
      { weight: "250g", price: 50 },
      { weight: "500g", price: 100 },
      { weight: "1kg", price: 200 },
    ],
    category: "dried-fruits",
    rating: 4.9,
    reviews: 89,
    image: medjoolImg,
    isNew: true,
    benefits: [
      "Source naturelle de sucre",
      "Riche en potassium et fibres",
      "Énergie instantanée",
      "Parfait pour les sportifs",
    ],
  },
  {
    id: 3,
    name: "Cerneaux de noix - حبات الجوز",
    description:
      "Cerneaux de noix frais et croquants, riches en saveur et en bienfaits. Un ingrédient parfait pour vos salades, pâtisseries ou petites faims.",
    sizes: [
      { weight: "250g", price: 40 },
      { weight: "500g", price: 80 },
      { weight: "1kg", price: 160 },
    ],
    discount: 12,
    category: "nuts",
    rating: 4.7,
    reviews: 156,
    image: noixImg,
    benefits: [
      "Riche en cuivre et magnésium",
      "Source de bonnes graisses",
      "Aide à la santé cardiaque",
      "Texture crémeuse unique",
    ],
  },
  {
    id: 4,
    name: "Raisins secs - الزبيب",
    description:
      "Raisins secs doux et parfumés, naturellement sucrés. Une source d’énergie saine et pratique, à grignoter ou à incorporer dans vos plats.",
    sizes: [
      { weight: "250g", price: 30 },
      { weight: "500g", price: 60 },
      { weight: "1kg", price: 120 },
    ],
    category: "dried-fruits",
    rating: 4.6,
    reviews: 203,
    image: raisinsSecsImg,
    benefits: ["Source naturelle d’énergie", "Riche en fibres", "Sans sucre ajouté", "Idéal pour les pâtisseries"],
  },
  {
    id: 5,
    name: "Noix de cajou - الكاجو",
    description:
      "Noix de cajou croquantes et délicatement grillées, au goût doux et savoureux. Riches en nutriments, elles sont parfaites pour un encas sain ou pour sublimer vos plats et apéritifs.",
    sizes: [
      { weight: "250g", price: 40 },
      { weight: "500g", price: 80 },
      { weight: "1kg", price: 160 },
    ],
    category: "nuts",
    rating: 4.8,
    reviews: 92,
    image: cajouImg,
    benefits: [
      "Riche en magnésium",
      "Saveur douce et crémeuse",
      "Source de bonnes graisses",
      "Parfait pour les collations",
    ],
  },
  {
    id: 6,
    name: "Pistaches Grillées",
    description:
      "Pistaches savoureuses, légèrement salées, au goût riche et raffiné. Idéales pour grignoter entre amis ou pour ajouter une touche croquante à vos recettes.",
    sizes: [
      { weight: "250g", price: 42 },
      { weight: "500g", price: 80 },
      { weight: "1kg", price: 160 },
    ],
    discount: 10,
    category: "nuts",
    rating: 4.9,
    reviews: 167,
    image: pistacheImg,
    benefits: ["Riche en protéines", "Source de potassium", "Aide à la satiété", "Collation plaisir"],
  },
  {
    id: 7,
    name: "Mélange Énergie",
    description:
      "Un mélange gourmand de fruits secs et de noix, pensé pour recharger vos batteries naturellement. Parfait pour les sportifs, les journées chargées ou les petites faims.",
    sizes: [
      { weight: "250g", price: 50 },
      { weight: "500g", price: 100 },
      { weight: "1kg", price: 150 },
    ],
    category: "mixes",
    rating: 4.5,
    reviews: 134,
    image: melangeImg,
    benefits: ["Riche en fibres", "Source de calcium", "Aide à la digestion", "Goût authentique"],
  },
]
