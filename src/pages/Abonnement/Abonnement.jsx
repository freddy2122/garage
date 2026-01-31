import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCheckCircle, HiStar, HiSparkles, HiShieldCheck, HiXMark, HiExclamationTriangle } from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getGarageToken } from '../../lib/auth';

const Abonnement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const avantagesStandard = [
    'Visibilité sur la plateforme',
    'Géolocalisation de votre garage',
    'Gestion de vos demandes',
    'Statistiques de base',
    'Support client standard',
    'Profil garage complet'
  ];

  const avantagesPremium = [
    'Tous les avantages Standard',
    'Badge "Garage Premium" visible',
    'Mise en avant dans les résultats de recherche',
    'Statistiques détaillées et avancées',
    'Support client prioritaire 24/7',
    'Gestion complète de vos avis clients',
    'Visibilité maximale sur la plateforme',
    'Publicité ciblée dans votre secteur'
  ];

  const handleSubscribe = async (tier) => {
    setError(null);
    setLoading(true);

    try {
      // 1. Vérifier l'authentification
      const token = getGarageToken();
      if (!token) {
        setError('Vous devez être connecté pour souscrire à un abonnement.');
        setTimeout(() => {
          navigate('/connexion');
        }, 2000);
        return;
      }

      // 2. Vérifier que le compte est approuvé
      const garageData = await apiFetch('/api/garage/me', {
        headers: authHeader(token),
      });

      if (!garageData || !garageData.garage) {
        setError('Profil garage introuvable. Veuillez vous reconnecter.');
        setTimeout(() => {
          navigate('/connexion');
        }, 2000);
        return;
      }

      const garage = garageData.garage;
      
      // 3. Vérifier le statut d'approbation
      if (garage.status !== 'approved') {
        setError(`Votre compte n'est pas encore approuvé. Statut actuel : ${garage.status === 'pending' ? 'En attente de validation' : 'Rejeté'}. Veuillez attendre la validation de votre compte par l'administrateur.`);
        setLoading(false);
        return;
      }

      // 4. Tout est OK, initier le paiement
      const paymentData = await apiFetch('/api/garage/subscription/payment', {
        method: 'POST',
        headers: {
          ...authHeader(token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subscription_tier: tier }),
      });

      if (paymentData.payment_url) {
        // Rediriger vers la page de paiement FedaPay
        window.location.href = paymentData.payment_url;
      } else {
        setError('Erreur lors de l\'initialisation du paiement. Veuillez réessayer.');
      }
    } catch (e) {
      console.error('Error subscribing:', e);
      
      if (e.status === 401 || e.status === 403) {
        setError('Votre session a expiré. Veuillez vous reconnecter.');
        setTimeout(() => {
          navigate('/connexion');
        }, 2000);
      } else if (e.data?.message) {
        setError(e.data.message);
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choisissez votre abonnement
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Rejoignez notre réseau de garages et développez votre activité
          </p>
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <HiExclamationTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-1">Erreur</h3>
                <p className="text-red-800">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-red-600 hover:text-red-800"
              >
                <HiXMark className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Cartes d'abonnement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Abonnement Standard */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 relative">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Standard</h2>
              <p className="text-gray-600">Parfait pour démarrer</p>
            </div>

            <div className="text-center mb-8">
              <div className="flex items-baseline justify-center space-x-2 mb-2">
                <span className="text-5xl md:text-6xl font-bold text-gray-900">15 000</span>
                <span className="text-2xl text-gray-600">FCFA</span>
              </div>
              <p className="text-gray-500 text-lg">/mois</p>
            </div>

            <div className="space-y-4 mb-8">
              {avantagesStandard.map((avantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <HiCheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{avantage}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={() => handleSubscribe('standard')}
                disabled={loading}
                className="inline-flex items-center justify-center w-full bg-joyce-blue hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Vérification...</span>
                  </>
                ) : (
                  <>
                    <span>Choisir Standard</span>
                    <HiSparkles className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Abonnement Premium */}
          <div className="bg-gradient-to-br from-joyce-orange to-orange-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-yellow-400 text-orange-900 px-4 py-2 rounded-full font-bold text-sm">
              POPULAIRE
            </div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <HiStar className="w-6 h-6 text-yellow-300" />
                  <h2 className="text-3xl font-bold">Premium</h2>
                </div>
                <p className="text-white/90">Maximum de visibilité</p>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center space-x-2 mb-2">
                  <span className="text-5xl md:text-6xl font-bold">30 000</span>
                  <span className="text-2xl">FCFA</span>
                </div>
                <p className="text-white/80 text-lg">/mois</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8">
                <div className="space-y-4">
                  {avantagesPremium.map((avantage, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <HiCheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{avantage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => handleSubscribe('premium')}
                  disabled={loading}
                  className="inline-flex items-center justify-center w-full bg-white hover:bg-gray-100 text-joyce-orange font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-joyce-orange border-t-transparent rounded-full animate-spin"></div>
                      <span>Vérification...</span>
                    </>
                  ) : (
                    <>
                      <span>Choisir Premium</span>
                      <HiStar className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Comparaison des offres */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Comparaison des offres</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Fonctionnalités</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-900">Standard</th>
                  <th className="text-center py-4 px-4 font-semibold text-joyce-orange">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-4 px-4 text-gray-700">Prix mensuel</td>
                  <td className="py-4 px-4 text-center font-semibold text-gray-900">15 000 FCFA</td>
                  <td className="py-4 px-4 text-center font-semibold text-joyce-orange">30 000 FCFA</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Visibilité sur la plateforme</td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Géolocalisation</td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Gestion des demandes</td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Badge Premium</td>
                  <td className="py-4 px-4 text-center"><HiXMark className="w-6 h-6 text-gray-400 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Mise en avant dans les résultats</td>
                  <td className="py-4 px-4 text-center"><HiXMark className="w-6 h-6 text-gray-400 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Statistiques avancées</td>
                  <td className="py-4 px-4 text-center"><HiXMark className="w-6 h-6 text-gray-400 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Support prioritaire</td>
                  <td className="py-4 px-4 text-center"><HiXMark className="w-6 h-6 text-gray-400 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Publicité ciblée</td>
                  <td className="py-4 px-4 text-center"><HiXMark className="w-6 h-6 text-gray-400 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><HiCheckCircle className="w-6 h-6 text-green-500 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Avantages communs */}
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
              <HiCheckCircle className="w-8 h-8 text-joyce-blue" />
            </div>
            <h3 className="font-bold text-xl mb-2">Validation rapide</h3>
            <p className="text-gray-600 text-sm">
              Votre compte validé sous 48h après vérification
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiStar className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="font-bold text-xl mb-2">Paiement sécurisé</h3>
            <p className="text-gray-600 text-sm">
              Transactions sécurisées et facturation mensuelle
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
                Votre abonnement est facturé mensuellement. Vous pouvez choisir entre l'abonnement Standard (15 000 FCFA/mois) ou Premium (30 000 FCFA/mois). Vous pouvez résilier à tout moment.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Puis-je changer d'abonnement ?</h3>
              <p className="text-gray-600">
                Oui, vous pouvez passer de Standard à Premium ou vice versa à tout moment. Le changement prend effet immédiatement et la facturation est ajustée au prorata.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Comment fonctionne la validation ?</h3>
              <p className="text-gray-600">
                Après votre inscription, notre équipe vérifie vos informations professionnelles (RCCM/IFU). La validation se fait sous 48h maximum. Une fois approuvé, vous pourrez souscrire à un abonnement.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Puis-je annuler mon abonnement ?</h3>
              <p className="text-gray-600">
                Oui, vous pouvez résilier votre abonnement à tout moment sans frais. La résiliation prend effet à la fin de la période de facturation en cours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Abonnement;
