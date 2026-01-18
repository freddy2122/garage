import React from 'react';
import { 
  HiClock, 
  HiShieldCheck, 
  HiCurrencyDollar,
  HiMapPin
} from 'react-icons/hi2';

const PourquoiNous = () => {
  const avantages = [
    {
      icon: HiClock,
      title: 'Disponible 24/7',
      description: 'Assistance rapide à tout moment'
    },
    {
      icon: HiShieldCheck,
      title: 'Garages certifiés',
      description: 'Professionnels de confiance'
    },
    {
      icon: HiCurrencyDollar,
      title: 'Prix transparents',
      description: 'Devis gratuits sans engagement'
    },
    {
      icon: HiMapPin,
      title: 'Géolocalisation',
      description: 'Trouvez les garagistes proches de vous'
    }
  ];

  return (
    <div className="w-full bg-gray-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi nous choisir ?
          </h2>
          <div className="w-24 h-1 bg-joyce-orange mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {avantages.map((avantage, index) => {
            const IconComponent = avantage.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="bg-joyce-orange/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-joyce-orange" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {avantage.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {avantage.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PourquoiNous;
