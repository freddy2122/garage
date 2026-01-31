import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiWrenchScrewdriver, 
  HiShieldCheck,
  HiBolt
} from 'react-icons/hi2';
import { FaMotorcycle } from 'react-icons/fa';

const Connexion = () => {
  const connexionOptions = [
    {
      id: 'garage',
      title: 'Garage / Mécanicien Auto',
      description: 'Connectez-vous à votre espace professionnel',
      icon: HiWrenchScrewdriver,
      link: '/garagiste/login',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'moto',
      title: 'Mécanicien Moto',
      description: 'Accédez à votre tableau de bord',
      icon: FaMotorcycle,
      link: '/moto/login',
      color: 'from-orange-500 to-orange-600',
      hoverColor: 'hover:from-orange-600 hover:to-orange-700'
    },
    {
      id: 'vulcanisateur',
      title: 'Vulcanisateur',
      description: 'Gérez votre activité',
      icon: HiBolt,
      link: '/vulcanisateur/login',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'admin',
      title: 'Administrateur',
      description: 'Accès à l\'administration',
      icon: HiShieldCheck,
      link: '/admin/login',
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    }
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Connexion
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choisissez votre type de compte pour vous connecter
          </p>
        </div>

        {/* Options de connexion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {connexionOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <Link
                key={option.id}
                to={option.link}
                className={`bg-gradient-to-r ${option.color} ${option.hoverColor} rounded-xl shadow-lg p-8 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4">
                    <IconComponent className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
                  <p className="text-white/90 mb-6">{option.description}</p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-2 font-semibold">
                    Se connecter →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Section inscription */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Vous n'avez pas encore de compte ?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/garagiste/inscription"
              className="bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Inscription Garage
            </Link>
            <Link
              to="/moto/inscription"
              className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Inscription Moto
            </Link>
            <Link
              to="/vulcanisateur/inscription"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Inscription Vulcanisateur
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connexion;
