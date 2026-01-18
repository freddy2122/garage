import React, { useState } from 'react';
import { 
  HiClock,
  HiCheckCircle,
  HiXMark,
  HiPhone,
  HiMapPin,
  HiCalendar,
  HiUser,
  HiFunnel
} from 'react-icons/hi2';

const DemandesGaragiste = () => {
  const [filter, setFilter] = useState('toutes'); // toutes, nouvelles, en-cours, terminees

  // Données statiques pour l'exemple
  const demandes = [
    {
      id: 1,
      client: 'Koffi Mensah',
      telephone: '+229 96 45 23 10',
      service: 'Dépannage moteur',
      adresse: 'Cotonou, Zongo',
      date: '2024-01-15 14:30',
      statut: 'nouvelle',
      note: 'Moteur qui ne démarre pas'
    },
    {
      id: 2,
      client: 'Awa Traoré',
      telephone: '+229 97 12 34 56',
      service: 'Réparation freinage',
      adresse: 'Porto-Novo, Centre ville',
      date: '2024-01-15 10:15',
      statut: 'en-cours',
      note: 'Freins qui grincent'
    },
    {
      id: 3,
      client: 'Jean Dossou',
      telephone: '+229 95 67 89 01',
      service: 'Vidange',
      adresse: 'Cotonou, Akpakpa',
      date: '2024-01-14 16:00',
      statut: 'terminee',
      note: 'Vidange périodique'
    },
    {
      id: 4,
      client: 'Marie Agbessi',
      telephone: '+229 98 76 54 32',
      service: 'Climatisation',
      adresse: 'Lomé, Bè',
      date: '2024-01-15 09:00',
      statut: 'nouvelle',
      note: 'Climatisation ne fonctionne plus'
    }
  ];

  const demandesFiltrees = filter === 'toutes' 
    ? demandes 
    : demandes.filter(d => d.statut === filter);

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

  const accepterDemande = (id) => {
    alert(`Demande #${id} acceptée !`);
    // Ici, on mettrait à jour le statut via l'API
  };

  const refuserDemande = (id) => {
    if (confirm('Êtes-vous sûr de vouloir refuser cette demande ?')) {
      alert(`Demande #${id} refusée.`);
      // Ici, on mettrait à jour le statut via l'API
    }
  };

  const terminerDemande = (id) => {
    if (confirm('Marquer cette demande comme terminée ?')) {
      alert(`Demande #${id} marquée comme terminée.`);
      // Ici, on mettrait à jour le statut via l'API
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Demandes de dépannage
        </h1>
        <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
        <p className="text-xl text-gray-600">
          Gérez vos demandes de service
        </p>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <HiFunnel className="w-5 h-5 text-gray-600" />
          <button
            onClick={() => setFilter('toutes')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'toutes'
                ? 'bg-joyce-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Toutes ({demandes.length})
          </button>
          <button
            onClick={() => setFilter('nouvelle')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'nouvelle'
                ? 'bg-joyce-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Nouvelles ({demandes.filter(d => d.statut === 'nouvelle').length})
          </button>
          <button
            onClick={() => setFilter('en-cours')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'en-cours'
                ? 'bg-joyce-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            En cours ({demandes.filter(d => d.statut === 'en-cours').length})
          </button>
          <button
            onClick={() => setFilter('terminee')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'terminee'
                ? 'bg-joyce-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Terminées ({demandes.filter(d => d.statut === 'terminee').length})
          </button>
        </div>
      </div>

      {/* Liste des demandes */}
      <div className="space-y-4">
        {demandesFiltrees.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <HiClock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">Aucune demande pour le moment</p>
          </div>
        ) : (
          demandesFiltrees.map((demande) => (
            <div key={demande.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                {/* Informations de la demande */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">Demande #{demande.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatutColor(demande.statut)}`}>
                          {getStatutLabel(demande.statut)}
                        </span>
                      </div>
                      <p className="text-lg text-gray-700 font-semibold">{demande.service}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <HiUser className="w-5 h-5 text-gray-400" />
                      <span>{demande.client}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <HiPhone className="w-5 h-5 text-gray-400" />
                      <a href={`tel:${demande.telephone}`} className="hover:text-joyce-blue">
                        {demande.telephone}
                      </a>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <HiMapPin className="w-5 h-5 text-gray-400" />
                      <span>{demande.adresse}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <HiCalendar className="w-5 h-5 text-gray-400" />
                      <span>{demande.date}</span>
                    </div>
                  </div>

                  {demande.note && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm text-gray-700">
                        <strong>Note :</strong> {demande.note}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 md:w-48">
                  {demande.statut === 'nouvelle' && (
                    <>
                      <button
                        onClick={() => accepterDemande(demande.id)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <HiCheckCircle className="w-5 h-5" />
                        <span>Accepter</span>
                      </button>
                      <button
                        onClick={() => refuserDemande(demande.id)}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <HiXMark className="w-5 h-5" />
                        <span>Refuser</span>
                      </button>
                    </>
                  )}
                  {demande.statut === 'en-cours' && (
                    <button
                      onClick={() => terminerDemande(demande.id)}
                      className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <HiCheckCircle className="w-5 h-5" />
                      <span>Marquer terminée</span>
                    </button>
                  )}
                  <a
                    href={`tel:${demande.telephone}`}
                    className="w-full bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <HiPhone className="w-5 h-5" />
                    <span>Appeler</span>
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DemandesGaragiste;
