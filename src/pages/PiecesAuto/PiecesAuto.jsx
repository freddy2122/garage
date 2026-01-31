import React from 'react';
import { Link } from 'react-router-dom';
import { HiCog6Tooth, HiShoppingCart, HiSparkles } from 'react-icons/hi2';

const PiecesAuto = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="relative bg-gradient-to-r from-joyce-blue to-blue-700 py-12 md:py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
              <HiCog6Tooth className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Pièces Automobiles
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Trouvez les pièces dont vous avez besoin et accédez à notre boutique.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Boutique pièces auto
            </h2>
            <p className="text-gray-600 mb-6">
              Accédez à la boutique pour rechercher par catégories et trouver la bonne référence pour votre véhicule.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-2">
                  <HiShoppingCart className="w-6 h-6 text-joyce-orange" />
                  <h3 className="font-bold text-gray-900">Catalogue</h3>
                </div>
                <p className="text-sm text-gray-600">Recherchez par catégorie et filtrez les produits.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-2">
                  <HiSparkles className="w-6 h-6 text-joyce-blue" />
                  <h3 className="font-bold text-gray-900">Qualité</h3>
                </div>
                <p className="text-sm text-gray-600">Pièces d'origine et compatibles selon disponibilité.</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/boutique"
                className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-5 rounded-lg transition-colors"
              >
                Aller à la boutique
              </Link>
              <Link
                to="/contact"
                className="bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors"
              >
                Demander un conseil
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Besoin d’une pièce spécifique ?</h2>
            <p className="text-gray-600 mb-5">
              Décrivez-nous votre besoin (marque, modèle, année) et on vous aide à la trouver.
            </p>
            <Link
              to="/contact"
              className="w-full bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors inline-flex items-center justify-center"
            >
              Contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PiecesAuto;
