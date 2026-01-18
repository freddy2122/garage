import React, { useState, useRef, useEffect } from 'react';
import { 
  HiMagnifyingGlass,
  HiMapPin,
  HiPhone,
  HiStar,
  HiPlay,
  HiPause,
  HiWrenchScrewdriver,
  HiChevronLeft,
  HiChevronRight,
  HiFunnel,
  HiXMark
} from 'react-icons/hi2';
import MapboxMap from '../../components/MapboxMap/MapboxMap';

const RechercheGarages = () => {
  const [searchFilters, setSearchFilters] = useState({
    zone: '',
    ville: '',
    langue: '',
    prix: ''
  });
  const [playingAudio, setPlayingAudio] = useState(null);
  const [selectedGarage, setSelectedGarage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 5;
  const audioRefs = useRef({});

  // Données statiques de démonstration - exactement comme la maquette
  const allGarages = [
    {
      id: 1,
      nom: 'Garage Premium Abidjan',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      distance: 4.2,
      note: 4.8,
      avis: 15,
      premium: true,
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      telephone: '+225 07 89 12 34 56',
      services: ['Mécanique générale', 'Climatisation'],
      position: { lat: 5.3700, lng: -4.0150 }
    },
    {
      id: 2,
      nom: 'Garage Express 24h',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
      distance: 1.5,
      note: 4.9,
      avis: 32,
      premium: true,
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      telephone: '+225 09 88 77 66 55',
      services: ['Dépannage 24/7', 'Remorquage'],
      position: { lat: 5.3580, lng: -4.0080 }
    },
    {
      id: 3,
      nom: 'Garage Togo Réparations',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      distance: 2.1,
      note: 5,
      avis: 11,
      premium: true,
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      telephone: '+225 07 12 34 56 78',
      services: ['Dépannage 24/7', 'Mécanique générale'],
      position: { lat: 5.3600, lng: -4.0083 }
    },
    {
      id: 4,
      nom: 'Mécano Oumar',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
      distance: 1.8,
      note: 5,
      avis: 8,
      premium: false,
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      telephone: '+225 05 98 76 54 32',
      services: ['Carrosserie', 'Peinture'],
      position: { lat: 5.3650, lng: -4.0100 }
    },
    {
      id: 5,
      nom: 'Auto Service Express',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      distance: 3.5,
      note: 4.5,
      avis: 23,
      premium: false,
      audioUrl: null,
      telephone: '+225 01 23 45 67 89',
      services: ['Diagnostic', 'Vidange', 'Pneus'],
      position: { lat: 5.3550, lng: -4.0050 }
    },
    {
      id: 6,
      nom: 'Atelier Mécanique Pro',
      photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop',
      distance: 2.8,
      note: 4.7,
      avis: 19,
      premium: false,
      audioUrl: null,
      telephone: '+225 08 77 66 55 44',
      services: ['Freinage', 'Suspension'],
      position: { lat: 5.3620, lng: -4.0120 }
    },
    {
      id: 7,
      nom: 'Garage Auto Plus',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      distance: 3.2,
      note: 4.6,
      avis: 14,
      premium: false,
      audioUrl: null,
      telephone: '+225 06 55 44 33 22',
      services: ['Vidange', 'Contrôle technique'],
      position: { lat: 5.3680, lng: -4.0130 }
    },
    {
      id: 8,
      nom: 'Service Rapide Auto',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
      distance: 2.5,
      note: 4.4,
      avis: 27,
      premium: false,
      audioUrl: null,
      telephone: '+225 04 33 22 11 00',
      services: ['Réparation express', 'Diagnostic'],
      position: { lat: 5.3610, lng: -4.0090 }
    }
  ];

  // Trier les garages : premium en premier, puis par distance
  const garages = React.useMemo(() => {
    return [...allGarages].sort((a, b) => {
      if (a.premium && !b.premium) return -1;
      if (!a.premium && b.premium) return 1;
      return a.distance - b.distance;
    });
  }, []);

  // Calcul de la pagination
  const totalPages = Math.ceil(garages.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentGarages = garages.slice(startIndex, endIndex);

  const handleFilterChange = (field, value) => {
    setSearchFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleAudio = (garageId, audioUrl) => {
    if (!audioUrl) {
      return;
    }

    // Arrêter l'audio en cours si un autre est en lecture
    if (playingAudio && playingAudio !== garageId) {
      const previousAudio = audioRefs.current[playingAudio];
      if (previousAudio) {
        previousAudio.pause();
        previousAudio.currentTime = 0;
      }
    }

    const audio = audioRefs.current[garageId];
    if (audio) {
      if (playingAudio === garageId) {
        // Pause si c'est le même audio
        audio.pause();
        setPlayingAudio(null);
      } else {
        // Jouer le nouvel audio
        audio.play();
        setPlayingAudio(garageId);
      }
    } else {
      // Créer un nouvel élément audio si nécessaire
      const newAudio = new Audio(audioUrl);
      newAudio.addEventListener('ended', () => setPlayingAudio(null));
      newAudio.addEventListener('error', () => {
        setPlayingAudio(null);
        alert('Erreur lors de la lecture de l\'audio');
      });
      audioRefs.current[garageId] = newAudio;
      newAudio.play();
      setPlayingAudio(garageId);
    }
  };

  useEffect(() => {
    // Réinitialiser la sélection quand on change de page
    const startIdx = (currentPage - 1) * itemsPerPage;
    const endIdx = startIdx + itemsPerPage;
    const pageGarages = garages.slice(startIdx, endIdx);
    if (pageGarages.length > 0) {
      setSelectedGarage(pageGarages[0]);
    }
  }, [currentPage, garages]);

  useEffect(() => {
    // Nettoyer les audios lors du démontage
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        if (audio) {
          audio.pause();
          audio.src = '';
        }
      });
    };
  }, []);

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Barre de recherche et filtres - Sticky en haut */}
      <div className="bg-white shadow-md sticky top-0 z-40 md:top-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Desktop: Affichage inline des filtres */}
          <div className="hidden md:flex flex-row gap-4 items-end">
            <div className="flex-1 grid grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Près de moi
                </label>
                <div className="relative">
                  <HiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Zone de panne"
                    value={searchFilters.zone}
                    onChange={(e) => handleFilterChange('zone', e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Ville ou Quartier
                </label>
                <input
                  type="text"
                  placeholder="Ville ou Quartier"
                  value={searchFilters.ville}
                  onChange={(e) => handleFilterChange('ville', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Langue
                </label>
                <select
                  value={searchFilters.langue}
                  onChange={(e) => handleFilterChange('langue', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm bg-white"
                >
                  <option value="">Toutes</option>
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="local">Langue locale</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Prix
                </label>
                <select
                  value={searchFilters.prix}
                  onChange={(e) => handleFilterChange('prix', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm bg-white"
                >
                  <option value="">Tous les prix</option>
                  <option value="low">Économique</option>
                  <option value="medium">Moyen</option>
                  <option value="high">Premium</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => {
                console.log('Recherche avec filtres:', searchFilters);
              }}
              className="bg-joyce-blue hover:bg-blue-700 text-white p-2.5 rounded-lg transition-colors shadow-md flex-shrink-0"
            >
              <HiMagnifyingGlass className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile: Bouton filtre et recherche */}
          <div className="md:hidden flex gap-3">
            <button
              onClick={() => setShowFilters(true)}
              className="bg-joyce-blue hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition-colors shadow-md flex items-center space-x-2 font-semibold"
            >
              <HiFunnel className="w-5 h-5" />
              <span>Filtres</span>
            </button>
            <button 
              onClick={() => {
                console.log('Recherche avec filtres:', searchFilters);
              }}
              className="bg-joyce-orange hover:bg-orange-600 text-white p-2.5 rounded-lg transition-colors shadow-md flex-shrink-0"
            >
              <HiMagnifyingGlass className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal des filtres - Mobile */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setShowFilters(false)}>
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Filtres de recherche</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <HiXMark className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Près de moi
                </label>
                <div className="relative">
                  <HiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Zone de panne"
                    value={searchFilters.zone}
                    onChange={(e) => handleFilterChange('zone', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ville ou Quartier
                </label>
                <input
                  type="text"
                  placeholder="Ville ou Quartier"
                  value={searchFilters.ville}
                  onChange={(e) => handleFilterChange('ville', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Langue
                </label>
                <select
                  value={searchFilters.langue}
                  onChange={(e) => handleFilterChange('langue', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none bg-white"
                >
                  <option value="">Toutes</option>
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="local">Langue locale</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Prix
                </label>
                <select
                  value={searchFilters.prix}
                  onChange={(e) => handleFilterChange('prix', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none bg-white"
                >
                  <option value="">Tous les prix</option>
                  <option value="low">Économique</option>
                  <option value="medium">Moyen</option>
                  <option value="high">Premium</option>
                </select>
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    setShowFilters(false);
                    console.log('Recherche avec filtres:', searchFilters);
                  }}
                  className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Appliquer les filtres
                </button>
                <button
                  onClick={() => {
                    setSearchFilters({ zone: '', ville: '', langue: '', prix: '' });
                  }}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Liste des garages - Panneau gauche */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Nos localisations
            </h2>
            
            <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
              {currentGarages.map((garage) => (
                <div
                  key={garage.id}
                  onClick={() => setSelectedGarage(garage)}
                  className={`bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all cursor-pointer border-2 ${
                    selectedGarage?.id === garage.id ? 'border-joyce-orange shadow-lg' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-start space-x-5">
                    {/* Photo de profil */}
                    <div className="flex-shrink-0">
                      <img
                        src={garage.photo}
                        alt={garage.nom}
                        className="w-20 h-20 rounded-full object-cover border-2 border-joyce-orange"
                      />
                    </div>

                    {/* Informations du garage */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-bold text-gray-900 text-xl">
                          {garage.nom}
                        </h3>
                        {garage.premium && (
                          <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
                            <HiStar className="w-3 h-3 mr-1" />
                            Premium
                          </span>
                        )}
                      </div>

                      {/* Distance */}
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <HiMapPin className="w-4 h-4 text-joyce-orange mr-1" />
                        <span>A {garage.distance} km</span>
                      </div>

                      {/* Note et avis */}
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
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

                      {/* Services */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {garage.services.slice(0, 2).map((service, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-blue-50 text-joyce-blue px-2 py-1 rounded-full flex items-center"
                          >
                            <HiWrenchScrewdriver className="w-3 h-3 mr-1" />
                            {service}
                          </span>
                        ))}
                      </div>

                      {/* Audio et Appel */}
                      <div className="flex items-center space-x-2">
                        {/* Bouton audio */}
                        {garage.audioUrl ? (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleAudio(garage.id, garage.audioUrl);
                              }}
                              className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                                playingAudio === garage.id
                                  ? 'bg-joyce-blue text-white'
                                  : 'bg-blue-50 text-joyce-blue hover:bg-blue-100'
                              }`}
                            >
                              {playingAudio === garage.id ? (
                                <HiPause className="w-5 h-5" />
                              ) : (
                                <HiPlay className="w-5 h-5" />
                              )}
                            </button>

                            {/* Waveform visuel (simulation) */}
                            <div className="flex-1 flex items-center space-x-1 h-10 bg-gray-50 rounded-lg px-3">
                              {[...Array(20)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1 bg-joyce-blue rounded-full transition-all ${
                                    playingAudio === garage.id
                                      ? 'animate-pulse'
                                      : 'opacity-30'
                                  }`}
                                  style={{
                                    height: playingAudio === garage.id 
                                      ? `${Math.random() * 70 + 30}%`
                                      : '30%',
                                    animationDelay: `${i * 0.05}s`
                                  }}
                                ></div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="flex-1 text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg text-center">
                            Pas d'audio
                          </div>
                        )}

                        {/* Bouton d'appel */}
                        <a
                          href={`tel:${garage.telephone}`}
                          className="bg-joyce-blue hover:bg-blue-700 text-white p-2.5 rounded-lg transition-colors shadow-md flex items-center justify-center flex-shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <HiPhone className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg transition-colors ${
                    currentPage === 1
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-joyce-blue text-white hover:bg-blue-700'
                  }`}
                >
                  <HiChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    // Afficher la première page, la dernière, la page actuelle et les pages adjacentes
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                            currentPage === page
                              ? 'bg-joyce-orange text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (
                      page === currentPage - 2 ||
                      page === currentPage + 2
                    ) {
                      return (
                        <span key={page} className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg transition-colors ${
                    currentPage === totalPages
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-joyce-blue text-white hover:bg-blue-700'
                  }`}
                >
                  <HiChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Info pagination */}
            <div className="mt-4 text-center text-sm text-gray-600">
              Page {currentPage} sur {totalPages} • {garages.length} garage{garages.length > 1 ? 's' : ''}
            </div>
          </div>

          {/* Carte Mapbox - Panneau droit */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-4 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                Carte des garages
              </h2>
              <div className="h-[400px] rounded-lg overflow-hidden relative border border-gray-200">
                {garages.length > 0 ? (
                  <MapboxMap
                    initialLat={selectedGarage?.position.lat || garages[0].position.lat}
                    initialLng={selectedGarage?.position.lng || garages[0].position.lng}
                    markerPosition={selectedGarage ? selectedGarage.position : garages[0].position}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                    <div className="text-center">
                      <HiMapPin className="w-16 h-16 text-joyce-blue mx-auto mb-4 opacity-50" />
                      <p className="text-gray-500 font-semibold">Aucun garage trouvé</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RechercheGarages;
