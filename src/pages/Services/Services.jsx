import React, { useEffect, useRef, useState } from 'react';
import { 
  HiTruck, 
  HiCog6Tooth, 
  HiMapPin, 
  HiPhone,
  HiWrenchScrewdriver,
  HiBolt,
  HiSparkles,
  HiCheckCircle,
  HiArrowRight
} from 'react-icons/hi2';

const Services = () => {
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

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

  const services = [
    {
      id: 1,
      icon: HiTruck,
      title: 'Dépannage 24/7',
      description: 'Trouvez rapidement un garagiste proche grâce à la géolocalisation. Intervention rapide et professionnelle.',
      features: ['Intervention sous 30 minutes', 'Tous types de pannes', 'Remorquage disponible', 'Assistance complète'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      icon: HiWrenchScrewdriver,
      title: 'Réparation Mécanique',
      description: 'Réparations de qualité effectuées par des mécaniciens certifiés dans nos garages partenaires.',
      features: ['Moteur et transmission', 'Freinage et suspension', 'Climatisation', 'Diagnostic complet'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 3,
      icon: HiCog6Tooth,
      title: 'Pièces Auto',
      description: 'Large gamme de pièces détachées d\'origine et compatibles pour tous les véhicules.',
      features: ['Pièces d\'origine', 'Livraison rapide', 'Garantie qualité', 'Prix compétitifs'],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      icon: HiBolt,
      title: 'Entretien & Révision',
      description: 'Services d\'entretien régulier pour maintenir votre véhicule en parfait état.',
      features: ['Vidange et filtres', 'Contrôle technique', 'Révision complète', 'Maintenance préventive'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 5,
      icon: HiSparkles,
      title: 'Carrosserie & Peinture',
      description: 'Restauration et réparation de carrosserie par des professionnels expérimentés.',
      features: ['Réparation de carrosserie', 'Peinture professionnelle', 'Débosselage sans peinture', 'Rénovation complète'],
      color: 'from-red-500 to-red-600'
    },
    {
      id: 6,
      icon: HiMapPin,
      title: 'Recherche Garage',
      description: 'Trouvez le garage le plus proche de chez vous parmi notre réseau de partenaires certifiés.',
      features: ['Géolocalisation précise', 'Garages certifiés', 'Avis clients', 'Réservation en ligne'],
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-joyce-blue to-blue-700 py-16 md:py-24 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
            Nos Services Automobiles
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in-delay">
            Mettez-vous en relation avec des garagistes professionnels près de chez vous
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const sectionKey = `service-${service.id}`;
            
            return (
              <div
                key={service.id}
                ref={(el) => (sectionRefs.current[sectionKey] = el)}
                className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform ${
                  isVisible[sectionKey]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Header avec gradient */}
                <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <HiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group">
                    <span>En savoir plus</span>
                    <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section CTA */}
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Besoin d'un service spécifique ?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contactez-nous pour obtenir un devis gratuit et personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33123456789"
              className="bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <HiPhone className="w-5 h-5" />
              <span>Appeler maintenant</span>
            </a>
            <button className="bg-joyce-blue hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
              <span>Demander un devis</span>
              <HiArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
