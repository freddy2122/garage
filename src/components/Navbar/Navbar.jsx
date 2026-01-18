import React from 'react';
import { Link } from 'react-router-dom';
import { HiUsers } from 'react-icons/hi2';

const Navbar = () => {
  return (
    <nav className="bg-joyce-blue w-full shadow-md sticky top-0 z-50 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-joyce-orange to-orange-600 text-white w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center font-bold text-xl md:text-2xl shadow-lg transition-transform group-hover:scale-105">
              J
            </div>
            <span className="text-white text-xl md:text-2xl font-bold tracking-wide">
              JOYCE
            </span>
          </Link>
          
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
            <li>
              <Link 
                to="/recherche-garages" 
                className="text-white hover:text-joyce-orange transition-colors duration-300 font-medium text-sm md:text-base relative group"
              >
                Garages
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-joyce-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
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
                Devenir partenaire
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
