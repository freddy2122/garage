import React, { useState, useEffect } from 'react';
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import { apiFetch } from '../../lib/api';

const Temoignages = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [temoignages, setTemoignages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTemoignages();
  }, []);

  const loadTemoignages = async () => {
    try {
      const data = await apiFetch('/api/temoignages?per_page=10');
      const items = Array.isArray(data?.data) ? data.data : [];
      setTemoignages(items);
      if (items.length > 0) {
        setCurrentTestimonial(0);
      }
    } catch (e) {
      console.error('Erreur chargement témoignages:', e);
      // En cas d'erreur, utiliser des témoignages par défaut
      setTemoignages([
        {
          id: 1,
          nom_client: 'Marie Dubois',
          note: 5,
          message: 'Service exceptionnel ! Intervention rapide et professionnelle. Je recommande vivement.',
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (temoignages.length > 0) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % temoignages.length);
      }, 6000);

      return () => clearInterval(interval);
    }
  }, [temoignages.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % temoignages.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + temoignages.length) % temoignages.length);
  };

  return (
    <div className="w-full bg-white py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ce que disent nos clients
          </h2>
          <div className="w-24 h-1 bg-joyce-orange mx-auto"></div>
        </div>

        {loading ? (
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg text-center text-gray-600">
            Chargement des témoignages...
          </div>
        ) : temoignages.length === 0 ? (
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg text-center text-gray-600">
            Aucun témoignage disponible pour le moment.
          </div>
        ) : (
          <div className="relative">
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="flex justify-center mb-6">
                {Array.from({ length: temoignages[currentTestimonial]?.note || 5 }).map((_, i) => (
                  <HiStar key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 text-lg md:text-xl text-center mb-8 italic">
                "{temoignages[currentTestimonial]?.message || ''}"
              </p>

              <div className="flex items-center justify-center space-x-4">
                <div className="text-4xl">
                  {temoignages[currentTestimonial]?.nom_client?.charAt(0)?.toUpperCase() || '👤'}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{temoignages[currentTestimonial]?.nom_client || ''}</p>
                  {temoignages[currentTestimonial]?.garage && (
                    <p className="text-gray-600 text-sm">{temoignages[currentTestimonial].garage.raison_sociale}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Boutons de navigation */}
            {temoignages.length > 1 && (
              <>
                <button
                  onClick={prevTestimonial}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all duration-300 z-10"
                  aria-label="Témoignage précédent"
                >
                  <HiChevronLeft className="w-6 h-6 text-joyce-blue" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all duration-300 z-10"
                  aria-label="Témoignage suivant"
                >
                  <HiChevronRight className="w-6 h-6 text-joyce-blue" />
                </button>

                {/* Indicateurs */}
                <div className="flex justify-center mt-6 space-x-2">
                  {temoignages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonial
                          ? 'bg-joyce-orange w-8'
                          : 'bg-gray-300 w-2 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Temoignages;
