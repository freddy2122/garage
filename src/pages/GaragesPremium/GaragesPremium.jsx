import React, { useState, useEffect, useRef } from 'react';
import { 
  HiStar,
  HiClock,
  HiWrenchScrewdriver,
  HiMapPin,
  HiPhone,
  HiCheckCircle,
  HiArrowRight,
  HiMagnifyingGlass
} from 'react-icons/hi2';

const GaragesPremium = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const filters = ['Tous', '24/7', 'Mécanique', 'Carrosserie', 'Express'];

  const garages = [
    {
      id: 1,
      name: 'Garage GLOTO',
      description: '24h/24 Assistance Rapide',
      specialite: 'Dépannage Express',
      note: 4.8,
      avis: 342,
      distance: '2.5 km',
      adresse: '45 Rue de la Mécanique, Paris',
      telephone: '01 23 45 67 89',
      horaires: '24h/24 - 7j/7',
      services: ['Dépannage', 'Mécanique', 'Diagnostic'],
      bgColor: 'bg-blue-600',
      icon: <HiClock className="w-6 h-6" />,
      tags: ['24/7', 'Express']
    },
    {
      id: 2,
      name: 'Atelier Auto Express',
      description: 'Spécialiste en Mécanique',
      specialite: 'Réparation Mécanique',
      note: 4.9,
      avis: 521,
      distance: '3.2 km',
      adresse: '78 Boulevard des Garages, Paris',
      telephone: '01 98 76 54 32',
      horaires: 'Lun-Sam: 8h-20h',
      services: ['Mécanique', 'Freinage', 'Climatisation'],
      bgColor: 'bg-red-600',
      icon: <HiWrenchScrewdriver className="w-6 h-6" />,
      tags: ['Mécanique']
    },
    {
      id: 3,
      name: 'Auto Service Pro',
      description: 'Réparation Express',
      specialite: 'Service Rapide',
      note: 4.7,
      avis: 289,
      distance: '1.8 km',
      adresse: '12 Avenue de la Réparation, Paris',
      telephone: '01 11 22 33 44',
      horaires: '24h/24 - 7j/7',
      services: ['Express', 'Vidange', 'Contrôle technique'],
      bgColor: 'bg-green-600',
      icon: <HiWrenchScrewdriver className="w-6 h-6" />,
      tags: ['24/7', 'Express']
    },
    {
      id: 4,
      name: 'Garage Expert',
      description: 'Service Premium',
      specialite: 'Haut de Gamme',
      note: 4.9,
      avis: 156,
      distance: '4.1 km',
      adresse: '90 Rue Premium, Paris',
      telephone: '01 55 66 77 88',
      horaires: 'Lun-Ven: 9h-19h',
      services: ['Premium', 'Carrosserie', 'Peinture'],
      bgColor: 'bg-purple-600',
      icon: <HiStar className="w-6 h-6" />,
      tags: ['Carrosserie']
    },
    {
      id: 5,
      name: 'Mécanique Express',
      description: 'Intervention Rapide',
      specialite: 'Dépannage Urgent',
      note: 4.6,
      avis: 412,
      distance: '2.9 km',
      adresse: '33 Impasse de la Réparation, Paris',
      telephone: '01 44 55 66 77',
      horaires: '24h/24 - 7j/7',
      services: ['Urgence', 'Dépannage', 'Remorquage'],
      bgColor: 'bg-orange-600',
      icon: <HiClock className="w-6 h-6" />,
      tags: ['24/7', 'Express']
    },
    {
      id: 6,
      name: 'Carrosserie Pro',
      description: 'Spécialiste Carrosserie',
      specialite: 'Restauration',
      note: 4.8,
      avis: 234,
      distance: '5.3 km',
      adresse: '67 Rue de la Carrosserie, Paris',
      telephone: '01 77 88 99 00',
      horaires: 'Lun-Sam: 8h-18h',
      services: ['Carrosserie', 'Peinture', 'Débosselage'],
      bgColor: 'bg-indigo-600',
      icon: <HiWrenchScrewdriver className="w-6 h-6" />,
      tags: ['Carrosserie']
    }
  ];

  useEffect(() => {
    const observers = Object.keys(sectionRefs.current).map((key) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [key]: true }));
          }
        },
        { threshold: 0.1 }
      );
    });

    Object.keys(sectionRefs.current).forEach((key, index) => {
      if (sectionRefs.current[key]) {
        observers[index].observe(sectionRefs.current[key]);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const filteredGarages = garages.filter(garage => {
    const matchSearch = garage.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       garage.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchFilter = selectedFilter === 'Tous' || garage.tags.includes(selectedFilter);
    return matchSearch && matchFilter;
  });

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-joyce-blue to-blue-700 py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <HiStar className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fade-in">
              Garages Premium
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in-delay">
            Découvrez notre sélection de garages certifiés et de confiance
          </p>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white shadow-md sticky top-0 z-40 md:top-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Barre de recherche */}
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un garage..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
              />
            </div>

            {/* Filtres */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 md:flex-wrap">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 ${
                    selectedFilter === filter
                      ? 'bg-joyce-orange text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grille des garages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {filteredGarages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Aucun garage trouvé</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredGarages.map((garage, index) => {
              const sectionKey = `garage-${garage.id}`;
              
              return (
                <div
                  key={garage.id}
                  ref={(el) => (sectionRefs.current[sectionKey] = el)}
                  className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform ${
                    isVisible[sectionKey]
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Header avec gradient */}
                  <div className={`${garage.bgColor} p-6 text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                          {garage.icon}
                        </div>
                        <div className="flex items-center space-x-1 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
                          <HiStar className="w-5 h-5 text-yellow-300 fill-current" />
                          <span className="font-bold">{garage.note}</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{garage.name}</h3>
                      <p className="text-white/90">{garage.description}</p>
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="p-6">
                    {/* Spécialité et distance */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-joyce-orange/10 text-joyce-orange px-3 py-1 rounded-full text-sm font-semibold">
                        {garage.specialite}
                      </span>
                      <div className="flex items-center text-gray-600 text-sm">
                        <HiMapPin className="w-4 h-4 mr-1" />
                        <span>{garage.distance}</span>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Services :</p>
                      <div className="flex flex-wrap gap-2">
                        {garage.services.map((service, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Informations */}
                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <HiMapPin className="w-4 h-4 mr-2 text-joyce-blue" />
                        <span className="truncate">{garage.adresse}</span>
                      </div>
                      <div className="flex items-center">
                        <HiPhone className="w-4 h-4 mr-2 text-joyce-blue" />
                        <a href={`tel:${garage.telephone}`} className="hover:text-joyce-orange transition-colors">
                          {garage.telephone}
                        </a>
                      </div>
                      <div className="flex items-center">
                        <HiClock className="w-4 h-4 mr-2 text-joyce-blue" />
                        <span>{garage.horaires}</span>
                      </div>
                    </div>

                    {/* Avis */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <HiStar
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(garage.note)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {garage.avis} avis
                      </span>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex gap-2">
                      <a
                        href={`tel:${garage.telephone}`}
                        className="flex-1 bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                      >
                        <HiPhone className="w-5 h-5" />
                        <span>Appeler</span>
                      </a>
                      <button className="flex-1 bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                        <span>Voir plus</span>
                        <HiArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Section info */}
      <div className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-joyce-blue to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Vous êtes garagiste ?
            </h2>
            <p className="text-xl mb-6 text-white/90">
              Rejoignez notre réseau de garages premium et augmentez votre visibilité
            </p>
            <a
              href="/garagiste/inscription"
              className="inline-flex items-center bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2"
            >
              <span>Devenir partenaire</span>
              <HiArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaragesPremium;
