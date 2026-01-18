import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiBuildingOffice,
  HiCheckCircle,
  HiXCircle,
  HiClock,
  HiUsers,
  HiChartBar,
  HiCurrencyDollar,
  HiArrowRight
} from 'react-icons/hi2';

const DashboardAdmin = () => {
  // Données statiques pour l'exemple
  const stats = {
    totalGarages: 156,
    garagesEnAttente: 12,
    garagesValides: 144,
    demandesAujourdhui: 45,
    clientsActifs: 892,
    revenusMois: 2340000,
    garagesPremium: 89
  };

  const recentGarages = [
    { id: 1, nom: 'Garage Auto Excellence', ville: 'Cotonou', pays: 'Bénin', date: '2024-01-15', statut: 'en_attente' },
    { id: 2, nom: 'Mécanique Express', ville: 'Lomé', pays: 'Togo', date: '2024-01-15', statut: 'en_attente' },
    { id: 3, nom: 'Auto Service Plus', ville: 'Cotonou', pays: 'Bénin', date: '2024-01-14', statut: 'valide' },
  ];

  return (
    <div className="w-full">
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total garages</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalGarages}</p>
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
              <p className="text-3xl font-bold text-orange-600">{stats.garagesEnAttente}</p>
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
              <p className="text-3xl font-bold text-gray-900">{stats.clientsActifs}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <HiUsers className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Revenus ce mois</p>
              <p className="text-3xl font-bold text-gray-900">{stats.revenusMois.toLocaleString()} FCFA</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <HiCurrencyDollar className="w-6 h-6 text-yellow-600" />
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
                  <p className="text-sm text-gray-600">{stats.garagesValides} garages actifs</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-600">{stats.garagesValides}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <HiClock className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-semibold text-gray-900">En attente de validation</p>
                  <p className="text-sm text-gray-600">Nécessitent une vérification</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-orange-600">{stats.garagesEnAttente}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Garages Premium</p>
                  <p className="text-sm text-gray-600">Abonnés actifs</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">{stats.garagesPremium}</span>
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
                <p className="text-sm text-gray-600">{stats.demandesAujourdhui} demandes</p>
              </div>
              <HiChartBar className="w-6 h-6 text-blue-600" />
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
              {recentGarages.map((garage) => (
                <tr key={garage.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{garage.nom}</td>
                  <td className="py-3 px-4 text-gray-600">{garage.ville}</td>
                  <td className="py-3 px-4 text-gray-600">{garage.pays}</td>
                  <td className="py-3 px-4 text-gray-600">{garage.date}</td>
                  <td className="py-3 px-4">
                    {garage.statut === 'en_attente' ? (
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                        En attente
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        Validé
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
