import React, { useState } from 'react';
import { 
  HiBuildingOffice,
  HiMagnifyingGlass,
  HiFunnel,
  HiCheckCircle,
  HiXCircle,
  HiEye,
  HiPhone,
  HiEnvelope,
  HiMapPin
} from 'react-icons/hi2';

const GestionGarages = () => {
  const [filter, setFilter] = useState('tous'); // tous, actifs, premium, inactifs
  const [searchTerm, setSearchTerm] = useState('');

  // Données statiques pour l'exemple
  const garages = [
    {
      id: 1,
      nom: 'Garage Auto Excellence',
      ville: 'Cotonou',
      pays: 'Bénin',
      telephone: '+229 96 45 23 10',
      email: 'contact@garage-excellence.bj',
      rccm: 'BJ-123-456-7890-AB',
      statut: 'actif',
      premium: true,
      dateInscription: '2023-12-15',
      noteMoyenne: 4.8
    },
    {
      id: 2,
      nom: 'Mécanique Express',
      ville: 'Lomé',
      pays: 'Togo',
      telephone: '+228 97 12 34 56',
      email: 'contact@mecanique-express.tg',
      rccm: 'TG-987-654-3210-XY',
      statut: 'actif',
      premium: false,
      dateInscription: '2024-01-10',
      noteMoyenne: 4.5
    },
    {
      id: 3,
      nom: 'Auto Service Plus',
      ville: 'Cotonou',
      pays: 'Bénin',
      telephone: '+229 95 67 89 01',
      email: 'contact@autoservice.bj',
      rccm: 'BJ-456-789-0123-CD',
      statut: 'inactif',
      premium: false,
      dateInscription: '2023-11-20',
      noteMoyenne: 4.2
    },
    {
      id: 4,
      nom: 'Garage Premium Auto',
      ville: 'Porto-Novo',
      pays: 'Bénin',
      telephone: '+229 98 76 54 32',
      email: 'contact@premiumauto.bj',
      rccm: 'BJ-789-012-3456-EF',
      statut: 'actif',
      premium: true,
      dateInscription: '2024-01-05',
      noteMoyenne: 4.9
    }
  ];

  const garagesFiltres = garages.filter(garage => {
    const matchFilter = filter === 'tous' || 
      (filter === 'premium' && garage.premium) ||
      (filter === 'actifs' && garage.statut === 'actif') ||
      (filter === 'inactifs' && garage.statut === 'inactif');
    
    const matchSearch = garage.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      garage.ville.toLowerCase().includes(searchTerm.toLowerCase()) ||
      garage.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchFilter && matchSearch;
  });

  const suspendreGarage = (id) => {
    if (confirm('Êtes-vous sûr de vouloir suspendre ce garage ?')) {
      alert(`Garage #${id} suspendu.`);
      // Logique de suspension
    }
  };

  const activerGarage = (id) => {
    if (confirm('Êtes-vous sûr de vouloir activer ce garage ?')) {
      alert(`Garage #${id} activé.`);
      // Logique d'activation
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Gestion des garages
        </h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">
          Gérez tous les garages de la plateforme
        </p>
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
              placeholder="Rechercher un garage..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
            />
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-3 items-center">
            <HiFunnel className="w-5 h-5 text-gray-600" />
            <button
              onClick={() => setFilter('tous')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'tous'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilter('premium')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'premium'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Premium
            </button>
            <button
              onClick={() => setFilter('actifs')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'actifs'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Actifs
            </button>
            <button
              onClick={() => setFilter('inactifs')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'inactifs'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Inactifs
            </button>
          </div>
        </div>
      </div>

      {/* Liste des garages */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Garage</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Contact</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">RCCM/IFU</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Localisation</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Note</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Statut</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {garagesFiltres.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-500">
                    Aucun garage trouvé
                  </td>
                </tr>
              ) : (
                garagesFiltres.map((garage) => (
                  <tr key={garage.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{garage.nom}</p>
                          {garage.premium && (
                            <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded">
                              Premium
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <HiPhone className="w-4 h-4" />
                          <span>{garage.telephone}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <HiEnvelope className="w-4 h-4" />
                          <span>{garage.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-sm">{garage.rccm}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <HiMapPin className="w-4 h-4" />
                        <span>{garage.ville}, {garage.pays}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-gray-900">{garage.noteMoyenne}</span>
                        <span className="text-yellow-500">★</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {garage.statut === 'actif' ? (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          Actif
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                          Inactif
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Voir détails"
                        >
                          <HiEye className="w-5 h-5" />
                        </button>
                        {garage.statut === 'actif' ? (
                          <button
                            onClick={() => suspendreGarage(garage.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Suspendre"
                          >
                            <HiXCircle className="w-5 h-5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => activerGarage(garage.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                            title="Activer"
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
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Affichage de {garagesFiltres.length} garage(s) sur {garages.length}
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

export default GestionGarages;
