import React from "react";
import Logo from "../images/Logo.png";
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              À propos de <span className="text-red-600">TouFakya</span>
            </h1>

            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Bienvenue chez <strong>TouFakya</strong>, votre destination de
                confiance pour les meilleurs fruits secs et produits naturels du
                Maroc.
              </p>

              <p>
                Depuis notre création, nous nous engageons à vous offrir une
                sélection premium de fruits secs de la plus haute qualité :
                amandes, noix, dattes, figues, et bien plus encore.
              </p>

              <p>
                Notre mission est simple : apporter à votre table les saveurs
                authentiques et les bienfaits nutritionnels des meilleurs
                produits naturels, soigneusement sélectionnés auprès de
                producteurs locaux de confiance.
              </p>

              <p>
                Que ce soit pour votre consommation quotidienne, vos moments de
                convivialité ou vos cadeaux, nous mettons un point d'honneur à
                vous garantir fraîcheur, qualité et satisfaction.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Nos engagements :
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="text-red-600 mr-2">✓</span>
                  Produits 100% naturels et de qualité premium
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-2">✓</span>
                  Livraison rapide et soignée
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-2">✓</span>
                  Service client à votre écoute
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-2">✓</span>
                  Prix compétitifs et transparents
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src={Logo}
                className="w-55 h-55 ml-17 sm:w-56  sm:h-56 md:w-72 md:h-72 lg:w-100 lg:h-100 mr-20 rounded-full shadow-2xl object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
