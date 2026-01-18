import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiTruck, 
  HiCog6Tooth, 
  HiMapPin, 
  HiPhone
} from 'react-icons/hi2';

const NosServices = () => {
  const services = [
    {
      icon: HiTruck,
      title: 'Dépannage',
      link: '/depannage',
      color: 'text-joyce-blue'
    },
    {
      icon: HiCog6Tooth,
      title: 'Pièces Auto',
      link: '/pieces-auto',
      color: 'text-joyce-orange'
    },
    {
      icon: HiMapPin,
      title: 'Recherche Garage',
      link: '/recherche-garage',
      color: 'text-joyce-blue'
    },
    {
      icon: HiPhone,
      title: 'Aide & Conseils',
      link: '/aide-conseils',
      color: 'text-joyce-orange'
    }
  ];

  return (
    <div className="w-full bg-white">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Titre de la section */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nos Services
            </h2>
            <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Connectez-vous avec des garagistes professionnels et trouvez les pièces dont vous avez besoin
          </p>
          </div>

          {/* Grille des services */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link
                  key={index}
                  to={service.link}
                  className="flex flex-col items-center p-4 md:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
                >
                  <div className={`${service.color} mb-3 transition-transform duration-300 group-hover:scale-110`}>
                    <IconComponent className="w-8 h-8 md:w-10 md:h-10" />
                  </div>
                  <span className="text-joyce-blue font-semibold text-sm md:text-base text-center group-hover:text-joyce-orange transition-colors duration-300">
                    {service.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NosServices;
