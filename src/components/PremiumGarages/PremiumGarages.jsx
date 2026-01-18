import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiStar, 
  HiMapPin, 
  HiPhone,
  HiArrowRight,
  HiPlay,
  HiWrenchScrewdriver
} from 'react-icons/hi2';

const PremiumGarages = () => {
  const garages = [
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
    }
  ];

  return (
    <div className="w-full bg-white relative -mt-20 md:-mt-32 lg:-mt-40 z-30">
      {/* Bandeau orange GARAGES PREMIUM */}
      <div className="bg-joyce-orange w-full py-3 md:py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HiStar className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-white font-bold text-lg md:text-xl lg:text-2xl tracking-wide">
                GARAGES PREMIUM
              </h2>
            </div>
            <Link
              to="/recherche-garages"
              className="text-white hover:text-gray-100 font-semibold flex items-center space-x-2 transition-colors group"
            >
              <span>Voir plus</span>
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Cartes des garages - Même design que la page RechercheGarages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {garages.map((garage) => (
            <div
              key={garage.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all border-2 border-transparent hover:border-joyce-orange"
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
                        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-joyce-blue hover:bg-blue-100 transition-colors">
                          <HiPlay className="w-5 h-5" />
                        </button>

                        {/* Waveform visuel (simulation) */}
                        <div className="flex-1 flex items-center space-x-1 h-10 bg-gray-50 rounded-lg px-3">
                          {[...Array(20)].map((_, i) => (
                            <div
                              key={i}
                              className="w-1 bg-joyce-blue rounded-full opacity-30"
                              style={{
                                height: '30%'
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
                    >
                      <HiPhone className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumGarages;
