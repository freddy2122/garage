import React from 'react';
import { Link } from 'react-router-dom';
import { HiPhone, HiArrowRight } from 'react-icons/hi2';

const CTA = () => {
  return (
    <div className="w-full bg-gradient-to-r from-joyce-blue to-blue-700 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Besoin d'une assistance rapide ?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Trouvez un garagiste proche de chez vous ou inscrivez-vous en tant que professionnel. Rejoignez notre réseau !
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/recherche-garage"
              className="bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <HiPhone className="w-6 h-6" />
              <span>Trouver un garagiste</span>
            </Link>
            
            <Link
              to="/garagiste/inscription"
              className="bg-joyce-blue hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <span>Devenir garagiste partenaire</span>
              <HiArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
