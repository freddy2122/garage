import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  HiXMark,
  HiClock,
  HiEnvelope,
  HiDocumentText
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import MapboxMap from '../../components/MapboxMap/MapboxMap';
import { apiFetch } from '../../lib/api';

const RechercheGarages = () => {
  const [searchParams] = useSearchParams();
  
  const [searchFilters, setSearchFilters] = useState({
    zone: searchParams.get('zone') || '',
    ville: searchParams.get('ville') || '',
    secteur: '',
    langue: searchParams.get('langue') || '',
    type: searchParams.get('type') || ''
  });
  const [playingAudio, setPlayingAudio] = useState(null);
  const [selectedGarage, setSelectedGarage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [garages, setGarages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const audioRefs = useRef({});

  // Fonction pour formater le numéro de téléphone pour WhatsApp
  const formatPhoneForWhatsApp = (phone) => {
    if (!phone || typeof phone !== 'string') return null;
    // Enlever tous les caractères non numériques sauf le +
    let cleaned = phone.replace(/[^\d+]/g, '');
    if (!cleaned || cleaned.length < 8) return null; // Numéro trop court
    
    // Si le numéro ne commence pas par +, ajouter l'indicatif de la Côte d'Ivoire (+225)
    if (!cleaned.startsWith('+')) {
      // Si le numéro commence par 0, le remplacer par +225
      if (cleaned.startsWith('0')) {
        cleaned = '+225' + cleaned.substring(1);
      } else {
        cleaned = '+225' + cleaned;
      }
    }
    return cleaned;
  };

  const adaptGarage = (g) => {
    const lat = g?.latitude != null ? parseFloat(g.latitude) : null;
    const lng = g?.longitude != null ? parseFloat(g.longitude) : null;
    // Utiliser la distance calculée par le backend si disponible
    const distance = g?.distance != null ? parseFloat(g.distance) : null;

    return {
      id: g.id,
      nom: g.raison_sociale,
      photo: g.photo_url || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
      distance: distance,
      note: 5,
      avis: 0,
      premium: Boolean(g.is_premium),
      subscriptionTier: g.subscription_tier || null, // 'premium', 'standard', ou null
      audioUrl: g.audio_url || null,
      telephone: g.telephone,
      email: g.email || '',
      whatsappUrl: g.telephone ? `https://wa.me/${formatPhoneForWhatsApp(g.telephone)}` : null,
      services: Array.isArray(g.services) ? g.services : [],
      position: lat != null && lng != null ? { lat, lng } : null,
      pays: g.pays || '',
      ville: g.ville || '',
      adresse: g.adresse || '',
      description: g.description || '',
      horaires: g.horaires || '',
    };
  };

  // Fonction pour convertir une adresse/zone en coordonnées (geocoding)
  const geocodeFromAddress = async (address) => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    if (!token || String(token).includes('.example')) {
      return null;
    }

    if (!address || !address.trim()) return null;

    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${encodeURIComponent(token)}&limit=1`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        return null;
      }

      const data = await res.json().catch(() => null);
      const first = Array.isArray(data?.features) ? data.features[0] : null;
      const coords = Array.isArray(first?.center) ? first.center : null;
      if (!coords || coords.length < 2) {
        return null;
      }

      return {
        lng: typeof coords[0] === 'number' ? coords[0] : null,
        lat: typeof coords[1] === 'number' ? coords[1] : null,
      };
    } catch (error) {
      console.error('Erreur geocoding:', error);
      return null;
    }
  };

  const loadGarages = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      
      // Filtre par ville
      if (searchFilters.ville) {
        params.set('ville', searchFilters.ville);
      }

      // Filtre par secteur
      if (searchFilters.secteur) {
        params.set('secteur', searchFilters.secteur);
      }

      // Filtre par langue
      if (searchFilters.langue) {
        params.set('langue', searchFilters.langue);
      }

      // Filtre par type
      if (searchFilters.type) {
        params.set('type', searchFilters.type);
      }

      // Recherche géographique : utiliser la zone ou la position de l'utilisateur
      let searchLocation = null;
      const radiusKm = 10; // Rayon par défaut de 10 km

      if (searchFilters.zone && searchFilters.zone.trim()) {
        // Si une zone est saisie, faire le geocoding
        const coords = await geocodeFromAddress(searchFilters.zone);
        if (coords && coords.lat && coords.lng) {
          searchLocation = coords;
        }
      } else if (userLocation && userLocation.lat && userLocation.lng) {
        // Sinon, utiliser la position de l'utilisateur si disponible
        searchLocation = userLocation;
      }

      // Si on a une localisation, ajouter les paramètres géographiques
      if (searchLocation && searchLocation.lat && searchLocation.lng) {
        params.set('lat', String(searchLocation.lat));
        params.set('lng', String(searchLocation.lng));
        params.set('radius_km', String(radiusKm));
      }

      const data = await apiFetch(`/api/garages?${params.toString()}`);

      const items = Array.isArray(data?.data) ? data.data : [];
      const adapted = items.map(adaptGarage);

      setGarages(adapted);
      setTotalPages(data?.last_page || 1);
      // Ne pas sélectionner automatiquement un garage au chargement
      // Le modal ne s'ouvrira que si l'utilisateur clique explicitement sur un garage
    } catch (error) {
      console.error('Erreur lors du chargement des garages:', error);
      alert('Erreur lors de la recherche. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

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
    loadGarages(currentPage);
  }, [currentPage]);

  // Charger les garages au montage si des paramètres d'URL sont présents
  useEffect(() => {
    if (searchParams.get('zone') || searchParams.get('ville') || searchParams.get('langue')) {
      loadGarages(1);
    }
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {}
    );
  }, []);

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
                  Secteur
                </label>
                <input
                  type="text"
                  placeholder="Secteur"
                  value={searchFilters.secteur}
                  onChange={(e) => handleFilterChange('secteur', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={searchFilters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-sm bg-white"
                >
                  <option value="">Tous</option>
                  <option value="garage">Garage</option>
                  <option value="moto">Mécanicien Moto</option>
                  <option value="vulcanisateur">Vulcanisateur</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => {
                setCurrentPage(1);
                loadGarages(1);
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
                setCurrentPage(1);
                loadGarages(1);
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
                  Secteur
                </label>
                <input
                  type="text"
                  placeholder="Secteur"
                  value={searchFilters.secteur}
                  onChange={(e) => handleFilterChange('secteur', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Type de professionnel
                </label>
                <select
                  value={searchFilters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none bg-white"
                >
                  <option value="">Tous</option>
                  <option value="garage">Garage</option>
                  <option value="moto">Mécanicien Moto</option>
                  <option value="vulcanisateur">Vulcanisateur</option>
                </select>
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    setShowFilters(false);
                    setCurrentPage(1);
                    loadGarages(1);
                  }}
                  className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Appliquer les filtres
                </button>
                <button
                  onClick={() => {
                    setSearchFilters({ zone: '', ville: '', secteur: '', langue: '', type: '' });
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
          <div className="lg:col-span-3 order-2 lg:order-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Nos localisations
            </h2>
            
            <div className="space-y-4 max-h-[calc(100vh-250px)] lg:max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
              {loading && (
                <div className="bg-white rounded-xl shadow-md p-5 text-gray-600">Chargement...</div>
              )}

              {!loading && garages.map((garage) => (
                <div
                  key={garage.id}
                  onClick={() => setSelectedGarage(garage)}
                  className={`bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all cursor-pointer border-2 ${
                    selectedGarage?.id === garage.id ? 'border-joyce-orange shadow-lg' : 'border-transparent'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-5">
                    {/* Photo de profil */}
                    <div className="flex-shrink-0 w-full sm:w-auto flex justify-center sm:justify-start">
                      <img
                        src={garage.photo}
                        alt={garage.nom}
                        className="w-20 h-20 rounded-full object-cover border-2 border-joyce-orange"
                      />
                    </div>

                    {/* Informations du garage */}
                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 mb-2 space-y-2 sm:space-y-0">
                        <h3 className="font-bold text-gray-900 text-lg sm:text-xl break-words">
                          {garage.nom}
                        </h3>
                        {garage.subscriptionTier === 'premium' && (
                          <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center w-fit">
                            <HiStar className="w-3 h-3 mr-1" />
                            Premium
                          </span>
                        )}
                        {garage.subscriptionTier === 'standard' && (
                          <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center w-fit">
                            Standard
                          </span>
                        )}
                      </div>

                      {/* Localisation complète */}
                      <div className="text-sm text-gray-600 mb-2">
                        <div className="flex items-start">
                          <HiMapPin className="w-4 h-4 text-joyce-orange mr-1 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            {garage.distance != null && (
                              <div className="font-semibold text-joyce-blue mb-1">
                                {garage.distance.toFixed(1)} km
                              </div>
                            )}
                            {garage.pays && (
                              <div className="text-gray-700">{garage.pays}</div>
                            )}
                            {garage.ville && (
                              <div className="text-gray-700">{garage.ville}</div>
                            )}
                            {garage.adresse && (
                              <div className="text-gray-600 text-xs">{garage.adresse}</div>
                            )}
                            {!garage.pays && !garage.ville && !garage.adresse && (
                              <span className="text-gray-500">
                                {garage.position ? 'Localisé' : 'Localisation inconnue'}
                              </span>
                            )}
                          </div>
                        </div>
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

                      {/* Services - Tous les badges */}
                      {garage.services && garage.services.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {garage.services.map((service, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-blue-50 text-joyce-blue px-2 py-1 rounded-full flex items-center whitespace-nowrap"
                            >
                              <HiWrenchScrewdriver className="w-3 h-3 mr-1 flex-shrink-0" />
                              <span className="truncate max-w-[150px] sm:max-w-none">{service}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Audio et Appel */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                        {/* Bouton audio */}
                        {garage.audioUrl ? (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleAudio(garage.id, garage.audioUrl);
                              }}
                              className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors flex-shrink-0 ${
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
                            <div className="flex-1 flex items-center space-x-1 h-10 bg-gray-50 rounded-lg px-3 min-w-0">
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

                        {/* Boutons d'appel et WhatsApp */}
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          {/* Bouton d'appel */}
                          <a
                            href={`tel:${garage.telephone}`}
                            className="bg-joyce-blue hover:bg-blue-700 text-white p-2.5 rounded-lg transition-colors shadow-md flex items-center justify-center flex-shrink-0"
                            onClick={(e) => e.stopPropagation()}
                            title="Appeler"
                          >
                            <HiPhone className="w-5 h-5" />
                          </a>

                          {/* Bouton WhatsApp */}
                          {garage.whatsappUrl && (
                            <a
                              href={garage.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-lg transition-colors shadow-md flex items-center justify-center flex-shrink-0"
                              onClick={(e) => e.stopPropagation()}
                              title="Contacter sur WhatsApp"
                            >
                              <FaWhatsapp className="w-5 h-5" />
                            </a>
                          )}
                        </div>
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
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-xl shadow-md p-4 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                Carte des garages
              </h2>
              <div className="h-[300px] sm:h-[400px] rounded-lg overflow-hidden relative border border-gray-200">
                {garages.length > 0 ? (
                  <MapboxMap
                    initialLat={(selectedGarage?.position?.lat ?? garages[0]?.position?.lat) || 5.3600}
                    initialLng={(selectedGarage?.position?.lng ?? garages[0]?.position?.lng) || -4.0083}
                    markerPosition={selectedGarage?.position || garages[0].position}
                    markers={garages
                      .filter((g) => g.position)
                      .map((g) => ({
                        id: g.id,
                        lat: g.position.lat,
                        lng: g.position.lng,
                        nom: g.nom,
                        popupContent: `
                          <div class="p-3 min-w-[200px]">
                            <h3 class="font-bold text-gray-900 mb-2">${g.nom || 'Garage'}</h3>
                            ${g.telephone ? `<p class="text-sm text-gray-600 mb-1">📞 ${g.telephone}</p>` : ''}
                            ${g.ville ? `<p class="text-sm text-gray-600 mb-1">📍 ${g.ville}${g.pays ? ', ' + g.pays : ''}</p>` : ''}
                            ${g.adresse ? `<p class="text-xs text-gray-500">${g.adresse}</p>` : ''}
                            ${g.distance != null ? `<p class="text-xs text-joyce-blue mt-2 font-semibold">${g.distance.toFixed(1)} km</p>` : ''}
                          </div>
                        `
                      }))}
                    showUserLocation={true}
                    userLocation={userLocation}
                    selectedMarkerId={selectedGarage?.id || null}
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

      {/* Modal de détails du garage */}
      {selectedGarage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedGarage(null)}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Détails du garage</h2>
              <button
                onClick={() => setSelectedGarage(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                title="Fermer"
              >
                <HiXMark className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex items-start space-x-4 mb-6">
                <img
                  src={selectedGarage.photo}
                  alt={selectedGarage.nom}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-joyce-orange flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 mb-2 space-y-2 sm:space-y-0">
                    <h3 className="font-bold text-gray-900 text-xl sm:text-2xl break-words">
                      {selectedGarage.nom}
                    </h3>
                    {selectedGarage.subscriptionTier === 'premium' && (
                      <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center flex-shrink-0">
                        <HiStar className="w-3 h-3 mr-1" />
                        Premium
                      </span>
                    )}
                    {selectedGarage.subscriptionTier === 'standard' && (
                      <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center flex-shrink-0">
                        Standard
                      </span>
                    )}
                  </div>
                  {selectedGarage.distance != null && (
                    <p className="text-sm font-semibold text-joyce-blue">
                      {selectedGarage.distance.toFixed(1)} km
                    </p>
                  )}
                </div>
              </div>

              {/* Localisation complète */}
              {(selectedGarage.pays || selectedGarage.ville || selectedGarage.adresse) && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-start">
                    <HiMapPin className="w-6 h-6 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      {selectedGarage.pays && (
                        <p className="text-gray-700 font-medium text-lg break-words">{selectedGarage.pays}</p>
                      )}
                      {selectedGarage.ville && (
                        <p className="text-gray-700 text-base break-words">{selectedGarage.ville}</p>
                      )}
                      {selectedGarage.adresse && (
                        <p className="text-gray-600 text-sm mt-1 break-words">{selectedGarage.adresse}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact */}
              <div className="mb-6 pb-6 border-b border-gray-200 space-y-3">
                {selectedGarage.telephone && (
                  <div className="flex items-center space-x-3">
                    <HiPhone className="w-6 h-6 text-joyce-blue flex-shrink-0" />
                    <a href={`tel:${selectedGarage.telephone}`} className="text-gray-700 hover:text-joyce-blue text-lg break-words overflow-wrap-anywhere">
                      {selectedGarage.telephone}
                    </a>
                  </div>
                )}
                {selectedGarage.email && (
                  <div className="flex items-center space-x-3">
                    <HiEnvelope className="w-6 h-6 text-joyce-blue flex-shrink-0" />
                    <a href={`mailto:${selectedGarage.email}`} className="text-gray-700 hover:text-joyce-blue break-words overflow-wrap-anywhere">
                      {selectedGarage.email}
                    </a>
                  </div>
                )}
              </div>

              {/* Horaires */}
              {selectedGarage.horaires && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-start">
                    <HiClock className="w-6 h-6 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 mb-2 text-lg">Horaires d'ouverture</p>
                      <p className="text-gray-700 whitespace-pre-line break-words">{selectedGarage.horaires}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Description */}
              {selectedGarage.description && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-start">
                    <HiDocumentText className="w-6 h-6 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 mb-2 text-lg">Description</p>
                      <p className="text-gray-700 break-words overflow-wrap-anywhere">{selectedGarage.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Services complets */}
              {selectedGarage.services && selectedGarage.services.length > 0 && (
                <div className="mb-6">
                  <p className="font-semibold text-gray-900 mb-3 text-lg">Services proposés</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedGarage.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="text-sm bg-blue-50 text-joyce-blue px-3 py-1.5 rounded-full flex items-center"
                      >
                        <HiWrenchScrewdriver className="w-4 h-4 mr-1 flex-shrink-0" />
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
                {selectedGarage.audioUrl && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleAudio(selectedGarage.id, selectedGarage.audioUrl);
                    }}
                    className={`flex items-center justify-center px-6 py-3 rounded-lg transition-colors ${
                      playingAudio === selectedGarage.id
                        ? 'bg-joyce-blue text-white'
                        : 'bg-blue-50 text-joyce-blue hover:bg-blue-100'
                    }`}
                  >
                    {playingAudio === selectedGarage.id ? (
                      <>
                        <HiPause className="w-5 h-5 mr-2" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <HiPlay className="w-5 h-5 mr-2" />
                        <span>Écouter la description</span>
                      </>
                    )}
                  </button>
                )}
                {selectedGarage.telephone && (
                  <a
                    href={`tel:${selectedGarage.telephone}`}
                    className="flex items-center justify-center px-6 py-3 bg-joyce-blue hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <HiPhone className="w-5 h-5 mr-2" />
                    <span>Appeler</span>
                  </a>
                )}
                {selectedGarage.whatsappUrl && (
                  <a
                    href={selectedGarage.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                  >
                    <FaWhatsapp className="w-5 h-5 mr-2" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RechercheGarages;
