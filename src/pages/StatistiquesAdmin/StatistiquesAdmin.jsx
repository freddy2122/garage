import React from 'react';
import { 
  HiChartBar,
  HiBuildingOffice,
  HiUsers,
  HiCurrencyDollar,
  HiArrowTrendingUp,
  HiArrowTrendingDown
} from 'react-icons/hi2';

const StatistiquesAdmin = () => {
  // Données statiques pour l'exemple
  const stats = {
    totalGarages: 156,
    nouveauxGarages: 12,
    garagesPremium: 89,
    clientsActifs: 892,
    demandesTotal: 2340,
    demandesMois: 156,
    revenusTotal: 15600000,
    revenusMois: 2340000,
    tauxCroissance: 12.5
  };

  const statsParPays = [
    { pays: 'Bénin', garages: 98, clients: 542 },
    { pays: 'Togo', garages: 58, clients: 350 }
  ];

  const evolutionMensuelle = [
    { mois: 'Jan', garages: 145, revenus: 2100000 },
    { mois: 'Fév', garages: 148, revenus: 2200000 },
    { mois: 'Mar', garages: 152, revenus: 2280000 },
    { mois: 'Avr', garages: 156, revenus: 2340000 }
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Statistiques
        </h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">
          Analyse des performances de la plateforme
        </p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <HiBuildingOffice className="w-6 h-6 text-blue-600" />
            </div>
            <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Total garages</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalGarages}</p>
          <p className="text-sm text-green-600 mt-2">+{stats.nouveauxGarages} ce mois</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <HiUsers className="w-6 h-6 text-green-600" />
            </div>
            <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Clients actifs</p>
          <p className="text-3xl font-bold text-gray-900">{stats.clientsActifs}</p>
          <p className="text-sm text-green-600 mt-2">+{stats.tauxCroissance}% vs mois dernier</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <HiChartBar className="w-6 h-6 text-yellow-600" />
            </div>
            <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Demandes ce mois</p>
          <p className="text-3xl font-bold text-gray-900">{stats.demandesMois}</p>
          <p className="text-sm text-gray-600 mt-2">{stats.demandesTotal} au total</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <HiCurrencyDollar className="w-6 h-6 text-purple-600" />
            </div>
            <HiArrowTrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Revenus ce mois</p>
          <p className="text-3xl font-bold text-gray-900">{stats.revenusMois.toLocaleString()} FCFA</p>
          <p className="text-sm text-gray-600 mt-2">{stats.revenusTotal.toLocaleString()} FCFA total</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Répartition par pays */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Répartition par pays</h2>
          <div className="space-y-4">
            {statsParPays.map((stat, index) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{stat.pays}</span>
                  <span className="text-sm text-gray-600">{stat.garages} garages</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(stat.garages / stats.totalGarages) * 100}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{stat.clients} clients actifs</span>
                  <span>{((stat.garages / stats.totalGarages) * 100).toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Garages Premium */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Garages Premium</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900">Garages Premium</p>
                <p className="text-sm text-gray-600">Abonnés actifs</p>
              </div>
              <span className="text-3xl font-bold text-yellow-600">{stats.garagesPremium}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900">Garages Standard</p>
                <p className="text-sm text-gray-600">Non abonnés</p>
              </div>
              <span className="text-3xl font-bold text-gray-600">{stats.totalGarages - stats.garagesPremium}</span>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">
                Taux d'abonnement : {((stats.garagesPremium / stats.totalGarages) * 100).toFixed(1)}%
              </p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-yellow-500 h-3 rounded-full"
                  style={{ width: `${(stats.garagesPremium / stats.totalGarages) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Évolution mensuelle */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Évolution mensuelle</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Mois</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Nombre de garages</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Revenus (FCFA)</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Évolution</th>
              </tr>
            </thead>
            <tbody>
              {evolutionMensuelle.map((mois, index) => {
                const prevMois = index > 0 ? evolutionMensuelle[index - 1] : null;
                const evolution = prevMois 
                  ? ((mois.garages - prevMois.garages) / prevMois.garages * 100).toFixed(1)
                  : '0';
                
                return (
                  <tr key={mois.mois} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{mois.mois}</td>
                    <td className="py-3 px-4 text-gray-600">{mois.garages}</td>
                    <td className="py-3 px-4 text-gray-600">{mois.revenus.toLocaleString()}</td>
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
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StatistiquesAdmin;
