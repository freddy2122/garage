import React from 'react';
import { Link } from 'react-router-dom';
import { HiUsers } from 'react-icons/hi2';
import Logo from '../Logo/Logo';

const Navbar = () => {
  return (
    <nav className="bg-joyce-blue w-full shadow-md sticky top-0 z-50 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Logo />
          
          {/* Navigation Menu */}
          <ul className="flex items-center space-x-4 md:space-x-6 lg:space-x-8">
            <li>
              <Link 
                to="/" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative group"
              >
                Accueil
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link 
                to="/services" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative group"
              >
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li className="relative group">
              <Link 
                to="/recherche-garages" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative"
              >
                Professionnels
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
              {/* Menu déroulant */}
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="py-2">
                  <Link 
                    to="/recherche-garages" 
                    className="block px-4 py-2 text-gray-700 hover:bg-joyce-blue hover:text-white transition-colors"
                  >
                    Tous les professionnels
                  </Link>
                  <Link 
                    to="/garages-premium" 
                    className="block px-4 py-2 text-gray-700 hover:bg-joyce-blue hover:text-white transition-colors"
                  >
                    Garages Premium
                  </Link>
                  <Link 
                    to="/motos-premium" 
                    className="block px-4 py-2 text-gray-700 hover:bg-joyce-orange hover:text-white transition-colors"
                  >
                    Mécaniciens Moto Premium
                  </Link>
                  <Link 
                    to="/vulcanisateurs-premium" 
                    className="block px-4 py-2 text-gray-700 hover:bg-green-600 hover:text-white transition-colors"
                  >
                    Vulcanisateurs Premium
                  </Link>
                </div>
              </div>
            </li>
            <li>
              <Link 
                to="/boutique" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative group"
              >
                Boutique
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link 
                to="/abonnement" 
                className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 text-sm md:text-base"
              >
                S'abonner
              </Link>
            </li>
            <li>
              <Link 
                to="/connexion" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative group flex items-center space-x-1"
              >
                <HiUsers className="w-4 h-4" />
                <span>Connexion</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
