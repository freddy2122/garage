import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  HiWrenchScrewdriver, 
  HiMapPin, 
  HiChevronDown,
  HiMagnifyingGlass,
  HiUsers,
  HiStar,
  HiClock,
  HiWrenchScrewdriver as HiWrench,
  HiChevronLeft,
  HiChevronRight
} from 'react-icons/hi2';
import NosServices from '../NosServices/NosServices';

const Hero = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const garages = [
    {
      id: 1,
      name: 'Garage GLOTO',
      description: '24h/24 Assistance Rapide',
      bgColor: 'bg-blue-600',
      icon: <HiClock className="w-6 h-6" />
    },
    {
      id: 2,
      name: 'Atelier Auto Express',
      description: 'Spécialiste en Mécanique',
      bgColor: 'bg-red-600',
      icon: <HiWrench className="w-6 h-6" />
    },
    {
      id: 3,
      name: 'Auto Service Pro',
      description: 'Réparation Express',
      bgColor: 'bg-green-600',
      icon: <HiWrenchScrewdriver className="w-6 h-6" />
    },
    {
      id: 4,
      name: 'Garage Expert',
      description: 'Service Premium',
      bgColor: 'bg-purple-600',
      icon: <HiClock className="w-6 h-6" />
    }
  ];

  // Calculer le nombre de slides visibles (2 sur desktop, 1 sur mobile)
  const slidesToShow = 2;
  const maxSlide = Math.max(0, garages.length - slidesToShow);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev >= maxSlide) {
          return 0; // Retour au début
        }
        return prev + 1;
      });
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [maxSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => {
      if (prev >= maxSlide) {
        return 0; // Retour au début
      }
      return prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => {
      if (prev <= 0) {
        return maxSlide; // Aller à la fin
      }
      return prev - 1;
    });
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Section Hero principale */}
      <div className="relative w-full min-h-[500px] md:min-h-[600px] lg:min-h-[650px] overflow-hidden flex items-center justify-center">
        {/* Image de fond principale */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        {/* Icône utilisateurs en haut à droite */}
        <div className="absolute top-4 right-4 md:top-6 md:right-8 z-20">
          <HiUsers className="w-6 h-6 md:w-8 md:h-8 text-white/80 drop-shadow-lg" />
        </div>

        {/* Contenu principal - Centré verticalement */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Titre principal */}
          <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white text-center mb-6 md:mb-8 drop-shadow-2xl">
            Dépannage & Services automobiles
          </h1>

          {/* Barre de recherche - Exactement comme la maquette */}
          <div className="bg-white rounded-xl shadow-2xl max-w-6xl mx-auto relative z-20 overflow-hidden">
            <div className="flex flex-col md:flex-row items-stretch">
              {/* Zone de panne */}
              <div className="relative flex-1 flex items-center px-4 md:px-6 py-4 md:py-5 border-r border-gray-200">
                <HiWrenchScrewdriver className="text-joyce-blue w-5 h-5 mr-3 flex-shrink-0" />
                <select className="flex-1 bg-transparent border-0 outline-none text-gray-700 font-medium cursor-pointer appearance-none pr-8">
                  <option>Zone de panne</option>
                  <option>Moteur</option>
                  <option>Batterie</option>
                  <option>Pneu crevé</option>
                  <option>Autre</option>
                </select>
                <HiChevronDown className="absolute right-4 md:right-6 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              {/* Séparateur vertical */}
              <div className="hidden md:block w-px bg-gray-200"></div>

              {/* Ville ou Quartier */}
              <div className="relative flex-1 flex items-center px-4 md:px-6 py-4 md:py-5 border-r border-gray-200">
                <HiMapPin className="text-joyce-blue w-5 h-5 mr-3 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="Ville ou Quartier"
                  className="flex-1 bg-transparent border-0 outline-none text-gray-700 font-medium placeholder-gray-500"
                />
              </div>

              {/* Séparateur vertical */}
              <div className="hidden md:block w-px bg-gray-200"></div>

              {/* Langue */}
              <div className="relative flex-1 flex items-center px-4 md:px-6 py-4 md:py-5 border-r border-gray-200">
                <select className="flex-1 bg-transparent border-0 outline-none text-gray-700 font-medium cursor-pointer appearance-none pr-8">
                  <option>Langue</option>
                  <option>Français</option>
                  <option>English</option>
                  <option>العربية</option>
                </select>
                <HiChevronDown className="absolute right-4 md:right-6 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              {/* Séparateur vertical */}
              <div className="hidden md:block w-px bg-gray-200"></div>

              {/* Prix */}
              <div className="relative flex-1 flex items-center px-4 md:px-6 py-4 md:py-5">
                <select className="flex-1 bg-transparent border-0 outline-none text-gray-700 font-medium cursor-pointer appearance-none pr-8">
                  <option>Prix</option>
                  <option>Tous les prix</option>
                  <option>€ - Économique</option>
                  <option>€€ - Moyen</option>
                  <option>€€€ - Premium</option>
                </select>
                <HiChevronDown className="absolute right-4 md:right-6 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              {/* Bouton de recherche orange */}
              <button 
                onClick={() => navigate('/recherche-garages')}
                className="bg-joyce-orange hover:bg-orange-600 text-white p-4 md:p-5 rounded-r-xl transition-all duration-300 flex items-center justify-center min-w-[60px] md:min-w-[80px] shadow-lg"
              >
                <HiMagnifyingGlass className="w-6 h-6 md:w-7 md:h-7" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section Carousel Garages Premium */}
      <div className="w-full bg-white relative -mt-20 md:-mt-32 lg:-mt-40 z-30">
        {/* Bandeau orange GARAGES PREMIUM */}
        <div className="bg-joyce-orange w-full py-3 md:py-4 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-2">
              <HiStar className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-white font-bold text-lg md:text-xl lg:text-2xl tracking-wide">
                GARAGES PREMIUM
              </h2>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="relative">
            {/* Container du carousel */}
            <div className="overflow-hidden rounded-xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * (100 / slidesToShow)}%)` }}
              >
                {garages.map((garage) => (
                  <div
                    key={garage.id}
                    className="min-w-full md:min-w-[50%] px-2"
                  >
                    <div className="relative rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
                      {/* Image de fond avec couleur */}
                      <div className={`${garage.bgColor} h-64 md:h-80 relative overflow-hidden`}>
                        {/* Pattern ou gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                        
                        {/* Icône de voiture stylisée */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 md:w-48 md:h-48 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <div className="text-white/80 text-6xl md:text-8xl">🚗</div>
                          </div>
                        </div>

                        {/* Contenu textuel */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 to-transparent">
                          <div className="flex items-center space-x-3 mb-2">
                            <div className="text-white">{garage.icon}</div>
                            <h3 className="text-white text-2xl md:text-3xl font-bold">
                              {garage.name}
                            </h3>
                          </div>
                          <p className="text-white/90 text-base md:text-lg">
                            {garage.description}
                          </p>
                        </div>

                        {/* Overlay au hover */}
                        <div className="absolute inset-0 bg-joyce-orange/0 group-hover:bg-joyce-orange/20 transition-all duration-300"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Boutons de navigation */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all duration-300 z-10 group"
              aria-label="Slide précédent"
            >
              <HiChevronLeft className="w-6 h-6 text-joyce-blue group-hover:text-joyce-orange transition-colors" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all duration-300 z-10 group"
              aria-label="Slide suivant"
            >
              <HiChevronRight className="w-6 h-6 text-joyce-blue group-hover:text-joyce-orange transition-colors" />
            </button>

            {/* Indicateurs de pagination */}
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: maxSlide + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-joyce-orange w-8'
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  aria-label={`Aller au slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section Nos Services */}
      <NosServices />
    </div>
  );
};

export default Hero;
