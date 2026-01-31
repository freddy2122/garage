import React, { useState, useEffect } from 'react';
import { 
  HiChartBar,
  HiBuildingOffice,
  HiUsers,
  HiCurrencyDollar,
  HiArrowTrendingUp,
  HiArrowTrendingDown,
  HiArrowPath
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const StatistiquesAdmin = () => {
  const [stats, setStats] = useState({});
  const [demandes, setDemandes] = useState({});
  const [garages, setGarages] = useState({});
  const [utilisateurs, setUtilisateurs] = useState({});
  const [servicesPopulaires, setServicesPopulaires] = useState([]);
  const [repartitionGeo, setRepartitionGeo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [periode, setPeriode] = useState('30jours');

  // Récupérer le token d'authentification
  const getAuthHeaders = () => {
    const token = getAdminToken();
    return token ? authHeader(token) : {};
  };

  // Charger les statistiques depuis l'API
  const fetchStatistiques = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFetch(`/api/admin/statistiques?periode=${periode}`, {
        headers: getAuthHeaders()
      });
      
      setStats(response);
      setDemandes(response.demandes);
      setGarages(response.garages);
      setUtilisateurs(response.utilisateurs);
      setServicesPopulaires(response.services_populaires);
      setRepartitionGeo(response.repartition_geographique);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des statistiques');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistiques();
  }, [periode]);

  return (
    <div className="w-full">
      <SuccessTooltip 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Statistiques
            </h1>
            <div className="w-24 h-1 bg-red-600 mb-4"></div>
            <p className="text-xl text-gray-600">
              Analyse des performances de la plateforme
            </p>
          </div>
          
          {/* Sélecteur de période */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Période:</label>
            <select
              value={periode}
              onChange={(e) => setPeriode(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
            >
              <option value="7jours">7 derniers jours</option>
              <option value="30jours">30 derniers jours</option>
              <option value="3mois">3 derniers mois</option>
              <option value="6mois">6 derniers mois</option>
              <option value="1an">1 an</option>
            </select>
            <button
              onClick={fetchStatistiques}
              disabled={loading}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
            >
              <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              <span>Rafraîchir</span>
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques principales */}
      {loading ? (
        <div className="py-12 text-center text-gray-500">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <p className="mt-4">Chargement des statistiques...</p>
        </div>
      ) : error ? (
        <div className="py-12 text-center text-red-500">
          <p>{error}</p>
          <button
            onClick={fetchStatistiques}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center space-x-2 mx-auto"
          >
            <HiArrowPath className="w-5 h-5" />
            <span>Réessayer</span>
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                </div>
                <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Total garages</p>
              <p className="text-3xl font-bold text-gray-900">{garages?.total || 0}</p>
              <p className="text-sm text-green-600 mt-2">{garages?.en_attente || 0} en attente</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <HiUsers className="w-6 h-6 text-green-600" />
                </div>
                <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Utilisateurs actifs</p>
              <p className="text-3xl font-bold text-gray-900">{utilisateurs?.actifs || 0}</p>
              <p className="text-sm text-gray-600 mt-2">{utilisateurs?.total || 0} au total</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <HiChartBar className="w-6 h-6 text-yellow-600" />
                </div>
                <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Demandes cette période</p>
              <p className="text-3xl font-bold text-gray-900">{demandes?.total || 0}</p>
              <p className="text-sm text-gray-600 mt-2">{demandes?.par_statut?.terminee || 0} terminées</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <HiCurrencyDollar className="w-6 h-6 text-purple-600" />
                </div>
                <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Garages approuvés</p>
              <p className="text-3xl font-bold text-gray-900">{garages?.approuves || 0}</p>
              <p className="text-sm text-gray-600 mt-2">{((garages?.approuves / garages?.total) * 100).toFixed(1)}% de taux</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Répartition par pays */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Répartition par pays</h2>
              <div className="space-y-4">
                {repartitionGeo.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucune donnée disponible</p>
                ) : (
                  repartitionGeo.map((stat, index) => (
                    <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{stat.pays} - {stat.ville}</span>
                        <span className="text-sm text-gray-600">{stat.count} demandes</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(stat.count / Math.max(...repartitionGeo.map(r => r.count))) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Services populaires */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Services les plus demandés</h2>
              <div className="space-y-4">
                {servicesPopulaires.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucune donnée disponible</p>
                ) : (
                  servicesPopulaires.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{service.service}</p>
                        <p className="text-sm text-gray-600">Demandes</p>
                      </div>
                      <span className="text-2xl font-bold text-blue-600">{service.count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Évolution mensuelle */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Évolution des demandes</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Mois</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Nombre de demandes</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Évolution</th>
                  </tr>
                </thead>
                <tbody>
                  {demandes?.par_mois?.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="py-12 text-center text-gray-500">
                        Aucune donnée disponible
                      </td>
                    </tr>
                  ) : (
                    demandes?.par_mois?.map((mois, index) => {
                      const prevMois = index > 0 ? demandes.par_mois[index - 1] : null;
                      const evolution = prevMois 
                        ? ((mois.count - prevMois.count) / prevMois.count * 100).toFixed(1)
                        : '0';
                      
                      return (
                        <tr key={mois.mois} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium text-gray-900">{mois.mois}</td>
                          <td className="py-3 px-4 text-gray-600">{mois.count}</td>
                          <td className="py-3 px-4">
                            {parseFloat(evolution) >= 0 ? (
                              <span className="text-green-600 flex items-center space-x-1">
                                <HiArrowTrendingUp className="w-4 h-4" />
                                <span>+{evolution}%</span>
                              </span>
                            ) : (
                              <span className="text-red-600 flex items-center space-x-1">
                                <HiArrowTrendingDown className="w-4 h-4" />
                                <span>{evolution}%</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StatistiquesAdmin;
