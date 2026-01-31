import React, { useEffect, useState } from 'react';
import { 
  HiCheckCircle,
  HiXCircle,
  HiStar,
  HiMagnifyingGlass,
  HiTrash,
  HiEye,
  HiFunnel
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';

const TemoignagesAdmin = () => {
  const [temoignages, setTemoignages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTemoignage, setSelectedTemoignage] = useState(null);
  const [filter, setFilter] = useState('tous'); // tous, pending, approved, rejected
  const [searchTerm, setSearchTerm] = useState('');

  const loadTemoignages = async () => {
    const token = getAdminToken();
    if (!token) return;

    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter !== 'tous') {
        params.set('status', filter);
      }

      const data = await apiFetch(`/api/admin/temoignages?${params.toString()}`, {
        headers: {
          ...authHeader(token),
        },
      });

      const items = Array.isArray(data?.data) ? data.data : [];
      setTemoignages(items);
      if (items.length > 0 && !selectedTemoignage) {
        setSelectedTemoignage(items[0]);
      }
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur chargement témoignages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTemoignages();
  }, [filter]);

  const approuverTemoignage = async (id) => {
    if (!confirm('Confirmer l\'approbation de ce témoignage ?')) return;

    const token = getAdminToken();
    if (!token) return;

    try {
      await apiFetch(`/api/admin/temoignages/${id}/approve`, {
        method: 'POST',
        headers: {
          ...authHeader(token),
        },
      });
      await loadTemoignages();
      if (selectedTemoignage?.id === id) {
        setSelectedTemoignage(null);
      }
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur approbation');
    }
  };

  const rejeterTemoignage = async (id) => {
    const raison = prompt('Raison du rejet (optionnel) :');
    if (raison === null) return;

    const token = getAdminToken();
    if (!token) return;

    try {
      await apiFetch(`/api/admin/temoignages/${id}/reject`, {
        method: 'POST',
        headers: {
          ...authHeader(token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rejection_reason: raison || null,
        }),
      });
      await loadTemoignages();
      if (selectedTemoignage?.id === id) {
        setSelectedTemoignage(null);
      }
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur rejet');
    }
  };

  const supprimerTemoignage = async (id) => {
    if (!confirm('Confirmer la suppression de ce témoignage ?')) return;

    const token = getAdminToken();
    if (!token) return;

    try {
      await apiFetch(`/api/admin/temoignages/${id}`, {
        method: 'DELETE',
        headers: {
          ...authHeader(token),
        },
      });
      await loadTemoignages();
      if (selectedTemoignage?.id === id) {
        setSelectedTemoignage(null);
      }
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur suppression');
    }
  };

  const temoignagesFiltres = temoignages.filter(t => {
    const matchSearch = t.nom_client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       t.message?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des témoignages</h1>
          <p className="text-gray-600">Validez ou rejetez les témoignages soumis par les clients</p>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par nom ou message..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
              />
            </div>
            <div className="flex gap-2">
              {['tous', 'pending', 'approved', 'rejected'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === f
                      ? 'bg-joyce-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {f === 'tous' ? 'Tous' : f === 'pending' ? 'En attente' : f === 'approved' ? 'Approuvés' : 'Rejetés'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Liste des témoignages */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md">
              {loading ? (
                <div className="p-8 text-center text-gray-600">Chargement...</div>
              ) : temoignagesFiltres.length === 0 ? (
                <div className="p-8 text-center text-gray-600">Aucun témoignage trouvé</div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {temoignagesFiltres.map((temoignage) => (
                    <div
                      key={temoignage.id}
                      onClick={() => setSelectedTemoignage(temoignage)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedTemoignage?.id === temoignage.id ? 'bg-blue-50 border-l-4 border-joyce-blue' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-bold text-gray-900">{temoignage.nom_client}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              temoignage.status === 'approved' ? 'bg-green-100 text-green-800' :
                              temoignage.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {temoignage.status === 'approved' ? 'Approuvé' :
                               temoignage.status === 'rejected' ? 'Rejeté' : 'En attente'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">{temoignage.message}</p>
                          <div className="flex items-center space-x-1 mt-2">
                            {[...Array(5)].map((_, i) => (
                              <HiStar
                                key={i}
                                className={`w-4 h-4 ${
                                  i < (temoignage.note || 5)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Détails du témoignage sélectionné */}
          <div className="lg:col-span-1">
            {selectedTemoignage ? (
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Détails</h2>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Nom</label>
                    <p className="text-gray-900 font-medium">{selectedTemoignage.nom_client}</p>
                  </div>

                  {selectedTemoignage.garage && (
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Garage</label>
                      <p className="text-gray-900">{selectedTemoignage.garage.raison_sociale}</p>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-semibold text-gray-700">Note</label>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <HiStar
                          key={i}
                          className={`w-5 h-5 ${
                            i < (selectedTemoignage.note || 5)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-gray-600">({selectedTemoignage.note || 5}/5)</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700">Message</label>
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedTemoignage.message}</p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700">Statut</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      selectedTemoignage.status === 'approved' ? 'bg-green-100 text-green-800' :
                      selectedTemoignage.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedTemoignage.status === 'approved' ? 'Approuvé' :
                       selectedTemoignage.status === 'rejected' ? 'Rejeté' : 'En attente'}
                    </span>
                  </div>

                  {selectedTemoignage.rejection_reason && (
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Raison du rejet</label>
                      <p className="text-gray-700">{selectedTemoignage.rejection_reason}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  {selectedTemoignage.status === 'pending' && (
                    <>
                      <button
                        onClick={() => approuverTemoignage(selectedTemoignage.id)}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <HiCheckCircle className="w-5 h-5" />
                        <span>Approuver</span>
                      </button>
                      <button
                        onClick={() => rejeterTemoignage(selectedTemoignage.id)}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <HiXCircle className="w-5 h-5" />
                        <span>Rejeter</span>
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => supprimerTemoignage(selectedTemoignage.id)}
                    className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <HiTrash className="w-5 h-5" />
                    <span>Supprimer</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6 text-center text-gray-500">
                Sélectionnez un témoignage pour voir les détails
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemoignagesAdmin;
