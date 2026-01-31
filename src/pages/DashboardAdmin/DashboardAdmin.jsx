import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HiChartBar,
  HiBuildingOffice,
  HiCheckCircle,
  HiXCircle,
  HiClock,
  HiUsers,
  HiCurrencyDollar,
  HiArrowRight,
  HiArrowPath
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const DashboardAdmin = () => {
  const [stats, setStats] = useState({});
  const [demandesRecentes, setDemandesRecentes] = useState([]);
  const [garagesRecents, setGaragesRecents] = useState([]);
  const [statsMensuelles, setStatsMensuelles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Récupérer le token d'authentification
  const getAuthHeaders = () => {
    const token = getAdminToken();
    return token ? authHeader(token) : {};
  };

  // Charger les données du dashboard
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFetch('/api/admin/dashboard', {
        headers: getAuthHeaders()
      });
      
      setStats(response.stats);
      setDemandesRecentes(response.demandes_recentes);
      setGaragesRecents(response.garages_recents);
      setStatsMensuelles(response.stats_mensuelles);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement du dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="w-full">
      <SuccessTooltip 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Tableau de bord Admin
        </h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">
          Vue d'ensemble de la plateforme
        </p>
      </div>

      {/* Statistiques principales */}
      {loading ? (
        <div className="py-12 text-center text-gray-500">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <p className="mt-4">Chargement du dashboard...</p>
        </div>
      ) : error ? (
        <div className="py-12 text-center text-red-500">
          <p>{error}</p>
          <button
            onClick={fetchDashboard}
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Total garages</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.total_garages || 0}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <Link to="/admin/garages" className="text-sm text-blue-600 hover:text-blue-700 mt-2 inline-block">
                Voir tous →
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">En attente</p>
                  <p className="text-3xl font-bold text-orange-600">{stats?.garages_en_attente || 0}</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <HiClock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <Link to="/admin/validation" className="text-sm text-orange-600 hover:text-orange-700 mt-2 inline-block">
                Valider maintenant →
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Clients actifs</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.utilisateurs_actifs || 0}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <HiUsers className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Demandes aujourd'hui</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.demandes_nouvelles || 0}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <HiChartBar className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Statut des garages */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <HiChartBar className="w-6 h-6 text-red-600 mr-2" />
                Statut des garages
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <HiCheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Garages validés</p>
                      <p className="text-sm text-gray-600">{stats?.garages_actifs || 0} garages actifs</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-green-600">{stats?.garages_actifs || 0}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <HiClock className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="font-semibold text-gray-900">En attente de validation</p>
                      <p className="text-sm text-gray-600">Nécessitent une vérification</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-orange-600">{stats?.garages_en_attente || 0}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Total utilisateurs</p>
                      <p className="text-sm text-gray-600">Tous comptes confondus</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-blue-600">{stats?.total_utilisateurs || 0}</span>
                </div>
              </div>
            </div>

            {/* Activité récente */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Activité aujourd'hui</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Nouvelles demandes</p>
                    <p className="text-sm text-gray-600">{stats?.demandes_nouvelles || 0} demandes</p>
                  </div>
                  <HiChartBar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">En cours</p>
                    <p className="text-sm text-gray-600">{stats?.demandes_en_cours || 0} demandes</p>
                  </div>
                  <HiClock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Garages récents */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Inscriptions récentes</h2>
              <Link 
                to="/admin/validation"
                className="text-red-600 hover:text-red-700 font-medium flex items-center space-x-1"
              >
                <span>Voir toutes</span>
                <HiArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Garage</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Ville</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Pays</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {garagesRecents.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-gray-500">
                        Aucun garage récent
                      </td>
                    </tr>
                  ) : (
                    garagesRecents.map((garage) => (
                      <tr key={garage.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">{garage.raison_sociale}</td>
                        <td className="py-3 px-4 text-gray-600">{garage.ville}</td>
                        <td className="py-3 px-4 text-gray-600">{garage.pays}</td>
                        <td className="py-3 px-4 text-gray-600">{new Date(garage.created_at).toLocaleDateString('fr-FR')}</td>
                        <td className="py-3 px-4">
                          {garage.approuve ? (
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                              Validé
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                              En attente
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <Link
                            to={`/admin/validation?id=${garage.id}`}
                            className="text-red-600 hover:text-red-700 font-medium text-sm"
                          >
                            Voir détails
                          </Link>
                        </td>
                      </tr>
                    ))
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

export default DashboardAdmin;
