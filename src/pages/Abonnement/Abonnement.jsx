import React from 'react';
import { HiCheckCircle, HiStar, HiSparkles, HiShieldCheck } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

const Abonnement = () => {
  const avantages = [
    'Visibilité accrue sur la plateforme',
    'Géolocalisation optimisée',
    'Gestion de vos demandes en temps réel',
    'Statistiques détaillées de votre activité',
    'Support client prioritaire',
    'Badge "Garage Premium"',
    'Mise en avant dans les résultats de recherche',
    'Gestion de vos avis clients'
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Abonnement Garagiste
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Rejoignez notre réseau de garages premium et développez votre activité
          </p>
        </div>

        {/* Offre principale */}
        <div className="bg-gradient-to-br from-joyce-blue to-blue-700 rounded-2xl shadow-2xl p-8 md:p-12 mb-12 text-white relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-joyce-orange text-white px-4 py-2 rounded-full font-bold text-sm">
            OFFRE SPÉCIALE
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <HiStar className="w-8 h-8 text-yellow-400" />
              <h2 className="text-3xl md:text-4xl font-bold">3 mois d'essai gratuit</h2>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 mb-8">
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center space-x-2 mb-2">
                  <span className="text-5xl md:text-6xl font-bold">15 000</span>
                  <span className="text-2xl">FCFA</span>
                  <span className="text-xl text-white/80">/mois</span>
                </div>
                <p className="text-white/90 text-lg">Après 3 mois d'essai gratuit</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {avantages.map((avantage, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <HiCheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span className="text-white/90">{avantage}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/garagiste/inscription"
                  className="inline-flex items-center bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2 text-lg"
                >
                  <span>Commencer l'essai gratuit</span>
                  <HiSparkles className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Détails de l'abonnement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="bg-joyce-orange/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiShieldCheck className="w-8 h-8 text-joyce-orange" />
            </div>
            <h3 className="font-bold text-xl mb-2">Sans engagement</h3>
            <p className="text-gray-600 text-sm">
              Résiliez votre abonnement à tout moment sans frais
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="bg-joyce-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiStar className="w-8 h-8 text-joyce-blue" />
            </div>
            <h3 className="font-bold text-xl mb-2">Essai gratuit</h3>
            <p className="text-gray-600 text-sm">
              3 mois complets pour tester toutes les fonctionnalités
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiCheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="font-bold text-xl mb-2">Validation rapide</h3>
            <p className="text-gray-600 text-sm">
              Votre compte validé sous 48h après vérification
            </p>
          </div>
        </div>

        {/* FAQ rapide */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Quand serai-je facturé ?</h3>
              <p className="text-gray-600">
                Après 3 mois d'essai gratuit, votre abonnement de 15 000 FCFA/mois sera automatiquement activé. Vous pouvez résilier à tout moment.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Comment fonctionne la validation ?</h3>
              <p className="text-gray-600">
                Après votre inscription, notre équipe vérifie vos informations professionnelles (SIRET, certifications). La validation se fait sous 48h maximum.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Puis-je annuler pendant l'essai ?</h3>
              <p className="text-gray-600">
                Oui, vous pouvez annuler à tout moment pendant la période d'essai sans aucun frais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Abonnement;
