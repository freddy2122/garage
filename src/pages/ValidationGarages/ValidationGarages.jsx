import React, { useState } from 'react';
import { 
  HiBuildingOffice,
  HiDocumentText,
  HiCheckCircle,
  HiXCircle,
  HiMagnifyingGlass,
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiCalendar
} from 'react-icons/hi2';

const ValidationGarages = () => {
  const [selectedGarage, setSelectedGarage] = useState(null);

  // Données statiques pour l'exemple
  const garagesEnAttente = [
    {
      id: 1,
      nom: 'Garage Auto Excellence',
      raisonSociale: 'Garage Auto Excellence SARL',
      rccm: 'BJ-123-456-7890-AB',
      pays: 'Bénin',
      ville: 'Cotonou',
      adresse: '123 Avenue de la République',
      telephone: '+229 96 45 23 10',
      email: 'contact@garage-excellence.bj',
      dateInscription: '2024-01-15',
      documentLegal: 'RCCM-2024.pdf'
    },
    {
      id: 2,
      nom: 'Mécanique Express',
      raisonSociale: 'Mécanique Express',
      rccm: 'TG-987-654-3210-XY',
      pays: 'Togo',
      ville: 'Lomé',
      adresse: '45 Boulevard du 30 Août',
      telephone: '+228 97 12 34 56',
      email: 'contact@mecanique-express.tg',
      dateInscription: '2024-01-14',
      documentLegal: 'IFU-2024.pdf'
    },
    {
      id: 3,
      nom: 'Auto Service Pro',
      raisonSociale: 'Auto Service Pro',
      rccm: 'BJ-456-789-0123-CD',
      pays: 'Bénin',
      ville: 'Porto-Novo',
      adresse: '78 Rue du Commerce',
      telephone: '+229 95 67 89 01',
      email: 'contact@autoservicepro.bj',
      dateInscription: '2024-01-13',
      documentLegal: 'RCCM-2024.pdf'
    }
  ];

  const validerGarage = (id) => {
    if (confirm('Confirmer la validation de ce garage ?')) {
      alert(`Garage #${id} validé avec succès !`);
      // Logique de validation
    }
  };

  const refuserGarage = (id) => {
    const raison = prompt('Raison du refus (optionnel) :');
    if (raison !== null) {
      alert(`Garage #${id} refusé. Raison : ${raison || 'Non spécifiée'}`);
      // Logique de refus
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Validation des inscriptions
        </h1>
        <div className="w-24 h-1 bg-red-600 mb-4"></div>
        <p className="text-xl text-gray-600">
          Validez ou refusez les nouvelles inscriptions de garages
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des garages en attente */}
        <div className="lg:col-span-2 space-y-4">
          {garagesEnAttente.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <HiCheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600">Aucune inscription en attente</p>
            </div>
          ) : (
            garagesEnAttente.map((garage) => (
              <div key={garage.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <HiBuildingOffice className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{garage.nom}</h3>
                      <p className="text-sm text-gray-600">{garage.raisonSociale}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                    En attente
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <HiMapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Adresse</p>
                      <p className="font-medium">{garage.adresse}</p>
                      <p className="text-sm">{garage.ville}, {garage.pays}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <HiPhone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Téléphone</p>
                      <p className="font-medium">{garage.telephone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <HiEnvelope className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{garage.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <HiDocumentText className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">RCCM/IFU</p>
                      <p className="font-medium">{garage.rccm}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <HiCalendar className="w-4 h-4" />
                    <span>Inscrit le {garage.dateInscription}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => validerGarage(garage.id)}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <HiCheckCircle className="w-5 h-5" />
                      <span>Valider</span>
                    </button>
                    <button
                      onClick={() => refuserGarage(garage.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <HiXCircle className="w-5 h-5" />
                      <span>Refuser</span>
                    </button>
                    <button
                      onClick={() => setSelectedGarage(garage)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                      Voir document
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Panneau de détails */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Document légal</h2>
          {selectedGarage ? (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <HiDocumentText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">{selectedGarage.documentLegal}</p>
                <button className="mt-3 text-red-600 hover:text-red-700 text-sm font-medium">
                  Télécharger le document
                </button>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note :</strong> Vérifiez le document légal avant de valider l'inscription.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <HiDocumentText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm">Sélectionnez un garage pour voir le document</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ValidationGarages;
