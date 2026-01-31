import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCheckCircle, HiStar, HiSparkles, HiXMark, HiArrowLeft, HiCreditCard } from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getGarageToken } from '../../lib/auth';

const PaiementAbonnement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [plans, setPlans] = useState(null);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);
  const [professionalType, setProfessionalType] = useState(null);
  const [selectedTier, setSelectedTier] = useState(null);
  const [error, setError] = useState(null);
  const [paymentUrl, setPaymentUrl] = useState(null);

  useEffect(() => {
    loadPlans();
    loadSubscriptionStatus();
  }, []);

  const getLoginPath = (type) => {
    if (type === 'moto') return '/moto/login';
    if (type === 'vulcanisateur') return '/vulcanisateur/login';
    return '/garagiste/login';
  };

  const loadPlans = async () => {
    try {
      const token = getGarageToken();
      if (!token) {
        // Essayer de détecter le type depuis l'URL
        const path = window.location.pathname;
        let detectedType = 'garage';
        if (path.includes('/moto/')) detectedType = 'moto';
        else if (path.includes('/vulcanisateur/')) detectedType = 'vulcanisateur';
        
        navigate(getLoginPath(detectedType));
        return;
      }

      const data = await apiFetch('/api/garage/subscription/plans', {
        headers: authHeader(token),
      });
      setPlans(data.plans);
      setProfessionalType(data.type || 'garage');
    } catch (e) {
      console.error('Error loading plans:', e);
      setError('Erreur lors du chargement des plans d\'abonnement');
    }
  };

  const loadSubscriptionStatus = async () => {
    try {
      const token = getGarageToken();
      if (!token) return;

      const data = await apiFetch('/api/garage/subscription/status', {
        headers: authHeader(token),
      });
      setSubscriptionStatus(data);
    } catch (e) {
      console.error('Error loading subscription status:', e);
    }
  };

  const handlePayment = async (tier) => {
    setLoading(true);
    setError(null);
    setSelectedTier(tier);

    try {
      const token = getGarageToken();
      if (!token) {
        // Essayer de détecter le type depuis l'URL
        const path = window.location.pathname;
        let detectedType = 'garage';
        if (path.includes('/moto/')) detectedType = 'moto';
        else if (path.includes('/vulcanisateur/')) detectedType = 'vulcanisateur';
        
        navigate(getLoginPath(detectedType));
        return;
      }

      const data = await apiFetch('/api/garage/subscription/payment', {
        method: 'POST',
        headers: {
          ...authHeader(token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subscription_tier: tier }),
      });

      if (data.payment_url) {
        // Rediriger vers la page de paiement FedaPay
        window.location.href = data.payment_url;
      } else {
        setError('Erreur lors de l\'initiation du paiement. Veuillez réessayer.');
      }
    } catch (e) {
      console.error('Error initiating payment:', e);
      setError(e?.data?.message || 'Erreur lors de l\'initiation du paiement. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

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

  if (!plans) {
    return (
      <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-joyce-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des plans d'abonnement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <HiArrowLeft className="w-5 h-5" />
            <span>Retour</span>
          </button>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choisissez votre abonnement
            </h1>
            <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {professionalType === 'moto' && 'Rejoignez notre réseau de mécaniciens moto et développez votre activité'}
              {professionalType === 'vulcanisateur' && 'Rejoignez notre réseau de vulcanisateurs et développez votre activité'}
              {(!professionalType || professionalType === 'garage') && 'Rejoignez notre réseau de garages et développez votre activité'}
            </p>
          </div>
        </div>

        {/* Statut de l'abonnement actuel */}
        {subscriptionStatus && subscriptionStatus.is_active && (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-green-900 mb-2">
                  Abonnement {subscriptionStatus.subscription_tier === 'premium' ? 'Premium' : 'Standard'} actif
                </h3>
                <p className="text-green-700">
                  Votre abonnement est actif jusqu'au {new Date(subscriptionStatus.subscription_end_date).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <HiCheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
            </div>
          </div>
        )}

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 border-2 border-red-500 rounded-xl p-4 mb-8">
            <div className="flex items-center space-x-2">
              <HiXMark className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Cartes d'abonnement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Abonnement Standard */}
          <div className={`bg-white rounded-2xl shadow-xl p-8 border-2 ${
            selectedTier === 'standard' ? 'border-joyce-blue' : 'border-gray-200'
          } relative`}>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Standard</h2>
              <p className="text-gray-600">Parfait pour démarrer</p>
            </div>

            <div className="text-center mb-8">
              <div className="flex items-baseline justify-center space-x-2 mb-2">
                <span className="text-5xl md:text-6xl font-bold text-gray-900">
                  {plans.standard.price_formatted}
                </span>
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
                onClick={() => handlePayment('standard')}
                disabled={loading || (subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'standard')}
                className={`inline-flex items-center justify-center w-full font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2 text-lg ${
                  loading || (subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'standard')
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-joyce-blue hover:bg-blue-700 text-white'
                }`}
              >
                {loading && selectedTier === 'standard' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Traitement...</span>
                  </>
                ) : subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'standard' ? (
                  <>
                    <HiCheckCircle className="w-5 h-5" />
                    <span>Abonnement actif</span>
                  </>
                ) : (
                  <>
                    <span>Choisir Standard</span>
                    <HiCreditCard className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Abonnement Premium */}
          <div className={`bg-gradient-to-br from-joyce-orange to-orange-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden border-2 ${
            selectedTier === 'premium' ? 'border-yellow-400' : 'border-transparent'
          }`}>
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
                  <span className="text-5xl md:text-6xl font-bold">
                    {plans.premium.price_formatted}
                  </span>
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
                  onClick={() => handlePayment('premium')}
                  disabled={loading || (subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'premium')}
                  className={`inline-flex items-center justify-center w-full font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2 text-lg ${
                    loading || (subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'premium')
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-white hover:bg-gray-100 text-joyce-orange'
                  }`}
                >
                  {loading && selectedTier === 'premium' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-joyce-orange border-t-transparent rounded-full animate-spin"></div>
                      <span>Traitement...</span>
                    </>
                  ) : subscriptionStatus?.is_active && subscriptionStatus.subscription_tier === 'premium' ? (
                    <>
                      <HiCheckCircle className="w-5 h-5" />
                      <span>Abonnement actif</span>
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

        {/* Informations de paiement */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <HiCreditCard className="w-6 h-6 text-joyce-orange mr-2" />
            Paiement sécurisé
          </h2>
          <p className="text-gray-600 mb-4">
            Le paiement est sécurisé via FedaPay. Vous serez redirigé vers une page de paiement sécurisée où vous pourrez payer avec Mobile Money (MTN, Orange, Moov).
          </p>
          <p className="text-sm text-gray-500">
            Après le paiement, votre abonnement sera activé automatiquement. Vous recevrez une confirmation par email.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaiementAbonnement;
