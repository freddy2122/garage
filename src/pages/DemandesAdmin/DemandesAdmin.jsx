import React, { useState, useEffect } from 'react';
import { 
  HiChartBar,
  HiMagnifyingGlass,
  HiFunnel,
  HiBuildingOffice,
  HiPhone,
  HiMapPin,
  HiCalendar,
  HiUser,
  HiClock,
  HiCheckCircle,
  HiXCircle,
  HiEye,
  HiArrowPath
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const DemandesAdmin = () => {
  const [filter, setFilter] = useState('toutes'); // toutes, nouvelles, en-cours, terminees
  const [searchTerm, setSearchTerm] = useState('');
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Récupérer le token d'authentification
  const getAuthHeaders = () => {
    const token = getAdminToken();
    return token ? authHeader(token) : {};
  };

  // Charger les demandes depuis l'API
  const fetchDemandes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (filter !== 'toutes') params.append('statut', filter);
      if (searchTerm) params.append('search', searchTerm);
      params.append('page', currentPage);
      
      const response = await apiFetch(`/api/admin/demandes?${params}`, {
        headers: getAuthHeaders()
      });
      
      setDemandes(response.demandes);
      setPagination(response.pagination);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des demandes');
    } finally {
      setLoading(false);
    }
  };

  // Effet pour charger les données
  useEffect(() => {
    fetchDemandes();
  }, [filter, currentPage]);

  // Effet pour la recherche avec debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentPage === 1) {
        fetchDemandes();
      } else {
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Mettre à jour le statut d'une demande
  const updateStatut = async (demandeId, nouveauStatut) => {
    try {
      await apiFetch(`/api/admin/demandes/${demandeId}/status`, {
        method: 'PUT',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ statut: nouveauStatut })
      });
      
      setSuccessMessage(`Statut de la demande mis à jour avec succès`);
      setShowSuccess(true);
      fetchDemandes();
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour du statut');
    }
  };

  const demandesFiltrees = demandes;

  const getStatutColor = (statut) => {
    switch(statut) {
      case 'nouvelle':
        return 'bg-blue-100 text-blue-800';
      case 'en-cours':
        return 'bg-orange-100 text-orange-800';
      case 'terminee':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatutLabel = (statut) => {
    switch(statut) {
      case 'nouvelle':
        return 'Nouvelle';
      case 'en-cours':
        return 'En cours';
      case 'terminee':
        return 'Terminée';
      default:
        return statut;
    }
  };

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
          Toutes les demandes
        </h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">
          Consultez toutes les demandes de dépannage de la plateforme
        </p>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total</p>
              <p className="text-3xl font-bold text-gray-900">{pagination?.total || 0}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">
              <HiChartBar className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Nouvelles</p>
              <p className="text-3xl font-bold text-blue-600">
                {demandes.filter(d => d.statut === 'nouvelle').length}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <HiClock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">En cours</p>
              <p className="text-3xl font-bold text-orange-600">
                {demandes.filter(d => d.statut === 'en-cours').length}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <HiCheckCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Terminées</p>
              <p className="text-3xl font-bold text-green-600">
                {demandes.filter(d => d.statut === 'terminee').length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <HiCheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Recherche */}
          <div className="flex-1 relative">
            <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par client, garage, service..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
            />
          </div>

          {/* Bouton de rafraîchissement */}
          <button
            onClick={fetchDemandes}
            disabled={loading}
            className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            <span>Rafraîchir</span>
          </button>

          {/* Filtres */}
          <div className="flex flex-wrap gap-3 items-center">
            <HiFunnel className="w-5 h-5 text-gray-600" />
            <button
              onClick={() => setFilter('toutes')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'toutes'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Toutes
            </button>
            <button
              onClick={() => setFilter('nouvelle')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'nouvelle'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Nouvelles
            </button>
            <button
              onClick={() => setFilter('en-cours')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'en-cours'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              En cours
            </button>
            <button
              onClick={() => setFilter('terminee')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'terminee'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Terminées
            </button>
          </div>
        </div>
      </div>

      {/* Liste des demandes */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-gray-500">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            <p className="mt-4">Chargement des demandes...</p>
          </div>
        ) : error ? (
          <div className="py-12 text-center text-red-500">
            <p>{error}</p>
            <button
              onClick={fetchDemandes}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Réessayer
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Garage</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Client</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Service</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Localisation</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Statut</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {demandesFiltrees.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-12 text-center text-gray-500">
                      Aucune demande trouvée
                    </td>
                  </tr>
                ) : (
                  demandesFiltrees.map((demande) => (
                    <tr key={demande.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-6 font-medium text-gray-900">#{demande.id}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <HiBuildingOffice className="w-5 h-5 text-gray-400" />
                          <span className="font-medium text-gray-900">
                            {demande.garage?.raison_sociale || 'N/A'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <p className="font-medium text-gray-900">{demande.nom_client}</p>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <HiPhone className="w-4 h-4" />
                            <span>{demande.telephone_client}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-gray-900">{demande.service}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <HiMapPin className="w-4 h-4" />
                          <span>{demande.ville}, {demande.pays}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{demande.adresse}</p>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <HiCalendar className="w-4 h-4" />
                          <span>{new Date(demande.created_at).toLocaleString('fr-FR')}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatutColor(demande.statut)}`}>
                          {getStatutLabel(demande.statut)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <button
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="Voir détails"
                          >
                            <HiEye className="w-5 h-5" />
                          </button>
                          {demande.statut === 'nouvelle' && (
                            <button
                              onClick={() => updateStatut(demande.id, 'en-cours')}
                              className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg"
                              title="Marquer en cours"
                            >
                              <HiClock className="w-5 h-5" />
                            </button>
                          )}
                          {demande.statut === 'en-cours' && (
                            <button
                              onClick={() => updateStatut(demande.id, 'terminee')}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                              title="Marquer terminée"
                            >
                              <HiCheckCircle className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.last_page > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Affichage de {demandes.length} demande(s) sur {pagination.total}
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Précédent
            </button>
            <span className="px-4 py-2 bg-red-600 text-white rounded-lg">
              {currentPage}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(pagination.last_page, currentPage + 1))}
              disabled={currentPage === pagination.last_page}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemandesAdmin;
