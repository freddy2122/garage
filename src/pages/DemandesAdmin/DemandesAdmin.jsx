import React, { useState } from 'react';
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
  HiEye
} from 'react-icons/hi2';

const DemandesAdmin = () => {
  const [filter, setFilter] = useState('toutes'); // toutes, nouvelles, en-cours, terminees
  const [searchTerm, setSearchTerm] = useState('');

  // Données statiques pour l'exemple
  const demandes = [
    {
      id: 1,
      garage: 'Garage Auto Excellence',
      garageId: 1,
      client: 'Koffi Mensah',
      telephone: '+229 96 45 23 10',
      service: 'Dépannage moteur',
      adresse: 'Cotonou, Zongo',
      ville: 'Cotonou',
      pays: 'Bénin',
      date: '2024-01-15 14:30',
      statut: 'nouvelle',
      note: 'Moteur qui ne démarre pas'
    },
    {
      id: 2,
      garage: 'Mécanique Express',
      garageId: 2,
      client: 'Awa Traoré',
      telephone: '+229 97 12 34 56',
      service: 'Réparation freinage',
      adresse: 'Porto-Novo, Centre ville',
      ville: 'Lomé',
      pays: 'Togo',
      date: '2024-01-15 10:15',
      statut: 'en-cours',
      note: 'Freins qui grincent'
    },
    {
      id: 3,
      garage: 'Garage Auto Excellence',
      garageId: 1,
      client: 'Jean Dossou',
      telephone: '+229 95 67 89 01',
      service: 'Vidange',
      adresse: 'Cotonou, Akpakpa',
      ville: 'Cotonou',
      pays: 'Bénin',
      date: '2024-01-14 16:00',
      statut: 'terminee',
      note: 'Vidange périodique'
    },
    {
      id: 4,
      garage: 'Auto Service Plus',
      garageId: 3,
      client: 'Marie Agbessi',
      telephone: '+229 98 76 54 32',
      service: 'Climatisation',
      adresse: 'Lomé, Bè',
      ville: 'Lomé',
      pays: 'Togo',
      date: '2024-01-15 09:00',
      statut: 'nouvelle',
      note: 'Climatisation ne fonctionne plus'
    },
    {
      id: 5,
      garage: 'Garage Premium Auto',
      garageId: 4,
      client: 'Koffi Amoussou',
      telephone: '+229 99 11 22 33',
      service: 'Réparation carrosserie',
      adresse: 'Porto-Novo, Route de l\'aéroport',
      ville: 'Porto-Novo',
      pays: 'Bénin',
      date: '2024-01-14 11:30',
      statut: 'en-cours',
      note: 'Bosse suite à un accident'
    },
    {
      id: 6,
      garage: 'Mécanique Express',
      garageId: 2,
      client: 'Togbe Adjovi',
      telephone: '+228 90 12 34 56',
      service: 'Diagnostic',
      adresse: 'Lomé, Tokoin',
      ville: 'Lomé',
      pays: 'Togo',
      date: '2024-01-13 15:45',
      statut: 'terminee',
      note: 'Vérification générale'
    }
  ];

  const demandesFiltrees = demandes.filter(demande => {
    const matchFilter = filter === 'toutes' || demande.statut === filter;
    const matchSearch = 
      demande.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      demande.garage.toLowerCase().includes(searchTerm.toLowerCase()) ||
      demande.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      demande.ville.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchFilter && matchSearch;
  });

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
              <p className="text-3xl font-bold text-gray-900">{demandes.length}</p>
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
                        <span className="font-medium text-gray-900">{demande.garage}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <p className="font-medium text-gray-900">{demande.client}</p>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <HiPhone className="w-4 h-4" />
                          <span>{demande.telephone}</span>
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
                        <span>{demande.date}</span>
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
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Affichage de {demandesFiltrees.length} demande(s) sur {demandes.length}
        </p>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            Précédent
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            1
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemandesAdmin;
