import React from 'react';
import { Link } from 'react-router-dom';
import { HiPhone, HiCheckCircle, HiChatBubbleLeftRight } from 'react-icons/hi2';

const AideConseils = () => {
  const conseils = [
    'Vérifiez le niveau d’huile et de liquide de refroidissement régulièrement.',
    'Surveillez la pression des pneus et l’état des plaquettes de frein.',
    'Faites un diagnostic dès l’apparition d’un voyant moteur.',
    'Planifiez une révision périodique pour éviter les pannes coûteuses.',
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="relative bg-gradient-to-r from-joyce-blue to-blue-700 py-12 md:py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
              <HiChatBubbleLeftRight className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Aide & Conseils
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Des conseils simples pour entretenir votre véhicule et savoir quoi faire en cas de problème.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Conseils rapides
            </h2>
            <p className="text-gray-600 mb-6">
              Si vous avez un doute, contactez un garage partenaire pour un avis professionnel.
            </p>

            <div className="space-y-3">
              {conseils.map((c, idx) => (
                <div key={idx} className="flex items-start space-x-2 bg-gray-50 rounded-lg p-4">
                  <HiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{c}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/recherche-garages"
                className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-5 rounded-lg transition-colors"
              >
                Trouver un garage
              </Link>
              <Link
                to="/contact"
                className="bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors"
              >
                Nous écrire
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Assistance</h2>
            <p className="text-gray-600 mb-5">
              En cas d’urgence, appelez-nous pour être orienté rapidement.
            </p>
            <a
              href="tel:+33123456789"
              className="w-full bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors inline-flex items-center justify-center space-x-2"
            >
              <HiPhone className="w-5 h-5" />
              <span>Appeler</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AideConseils;
