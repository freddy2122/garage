import React, { useState, useEffect, useMemo } from 'react';
import {
  HiUsers,
  HiMagnifyingGlass,
  HiFunnel,
  HiUser,
  HiShieldCheck,
  HiBuildingOffice,
  HiArrowPath,
  HiEye,
  HiChevronLeft,
  HiChevronRight
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const UtilisateursAdmin = () => {
  const [filter, setFilter] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [utilisateurs, setUtilisateurs] = useState([]);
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

  // Charger les utilisateurs depuis l'API
  const fetchUtilisateurs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (filter !== 'tous') {
        if (filter === 'admins') params.append('role', 'admin');
        if (filter === 'garages') params.append('role', 'garage');
        if (filter === 'clients') params.append('role', 'client');
        if (filter === 'suspendus') params.append('statut', 'inactif');
      }
      if (searchTerm) params.append('search', searchTerm);
      params.append('page', currentPage);
      
      const response = await apiFetch(`/api/admin/utilisateurs?${params}`, {
        headers: getAuthHeaders()
      });
      
      setUtilisateurs(response.utilisateurs);
      setPagination(response.pagination);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  // Effet pour charger les données
  useEffect(() => {
    fetchUtilisateurs();
  }, [filter, currentPage]);

  // Effet pour la recherche avec debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentPage === 1) {
        fetchUtilisateurs();
      } else {
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Activer/Désactiver un utilisateur
  const toggleUserStatus = async (userId) => {
    try {
      await apiFetch(`/api/admin/utilisateurs/${userId}/toggle-status`, {
        method: 'POST',
        headers: getAuthHeaders()
      });
      
      setSuccessMessage('Statut de l\'utilisateur mis à jour avec succès');
      setShowSuccess(true);
      fetchUtilisateurs();
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour du statut');
    }
  };

  const utilisateursFiltres = utilisateurs;

  const roleLabel = (role) => {
    if (role === 'admin') return 'Admin';
    if (role === 'garage') return 'Garage';
    if (role === 'client') return 'Client';
    return role;
  };

  const roleIcon = (role) => {
    if (role === 'admin') return HiShieldCheck;
    if (role === 'garage') return HiBuildingOffice;
    return HiUser;
  };

  const roleBadgeClass = (role) => {
    if (role === 'admin') return 'bg-red-100 text-red-800';
    if (role === 'garage') return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  const statutBadgeClass = (statut) => {
    if (statut) return 'bg-green-100 text-green-800';
    return 'bg-orange-100 text-orange-800';
  };

  return (
    <div className="w-full">
      <SuccessTooltip 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Utilisateurs</h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">Gestion des comptes (admin, garages, clients)</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom, email, rôle..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
            />
          </div>

          {/* Bouton de rafraîchissement */}
          <button
            onClick={fetchUtilisateurs}
            disabled={loading}
            className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            <span>Rafraîchir</span>
          </button>

          <div className="flex flex-wrap gap-3 items-center">
            <HiFunnel className="w-5 h-5 text-gray-600" />
            <button
              onClick={() => setFilter('tous')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'tous' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilter('admins')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'admins' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Admins
            </button>
            <button
              onClick={() => setFilter('garages')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'garages' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Garages
            </button>
            <button
              onClick={() => setFilter('clients')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'clients' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Clients
            </button>
            <button
              onClick={() => setFilter('suspendus')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'suspendus' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Suspendus
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-gray-500">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            <p className="mt-4">Chargement des utilisateurs...</p>
          </div>
        ) : error ? (
          <div className="py-12 text-center text-red-500">
            <p>{error}</p>
            <button
              onClick={fetchUtilisateurs}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Réessayer
            </button>
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="bg-red-100 p-3 rounded-full">
                  <HiUsers className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-xl font-bold text-gray-900">{pagination?.total || 0}</p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Utilisateur</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Rôle</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Statut</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {utilisateursFiltres.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-gray-500">Aucun utilisateur trouvé</td>
                    </tr>
                  ) : (
                    utilisateursFiltres.map((u) => {
                      const Icon = roleIcon(u.role);

                      return (
                        <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                <Icon className="w-5 h-5 text-gray-600" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">{u.name}</p>
                                <p className="text-xs text-gray-500">#{u.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600">{u.email}</td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${roleBadgeClass(u.role)}`}>
                              {roleLabel(u.role)}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statutBadgeClass(u.actif)}`}>
                              {u.actif ? 'Actif' : 'Inactif'}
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
                              <button
                                onClick={() => toggleUserStatus(u.id)}
                                className={`p-2 rounded-lg transition-colors ${
                                  u.actif 
                                    ? 'text-orange-600 hover:bg-orange-50' 
                                    : 'text-green-600 hover:bg-green-50'
                                }`}
                                title={u.actif ? 'Désactiver' : 'Activer'}
                              >
                                {u.actif ? (
                                  <HiChevronRight className="w-5 h-5" />
                                ) : (
                                  <HiChevronLeft className="w-5 h-5" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between p-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Affichage de {utilisateurs.length} utilisateur(s) sur {pagination.total}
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
          </>
        )}
      </div>
    </div>
  );
};

export default UtilisateursAdmin;
