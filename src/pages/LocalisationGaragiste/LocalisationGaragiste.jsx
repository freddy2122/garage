import React, { useState } from 'react';
import { 
  HiMapPin,
  HiPencil,
  HiCheckCircle,
  HiXMark
} from 'react-icons/hi2';

const LocalisationGaragiste = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [location, setLocation] = useState({
    adresse: '123 Avenue de la République',
    ville: 'Cotonou',
    pays: 'Bénin',
    latitude: 6.3694,
    longitude: 2.4240
  });

  const [formData, setFormData] = useState({ ...location });

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
          alert('Impossible d\'obtenir votre localisation. Vérifiez les permissions.');
        }
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocation({ ...formData });
    setIsEditing(false);
    alert('Localisation mise à jour avec succès !');
    // Ici, on enverrait les données au backend
  };

  const handleCancel = () => {
    setFormData({ ...location });
    setIsEditing(false);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Localisation du garage
        </h1>
        <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
        <p className="text-xl text-gray-600">
          Gérez l'adresse et la position GPS de votre garage
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <HiMapPin className="w-6 h-6 text-joyce-orange mr-2" />
              Informations de localisation
            </h2>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-joyce-blue hover:text-joyce-orange flex items-center space-x-2"
              >
                <HiPencil className="w-5 h-5" />
                <span>Modifier</span>
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Adresse complète *
                </label>
                <input
                  type="text"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  placeholder="Rue, numéro"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ville *
                  </label>
                  <input
                    type="text"
                    name="ville"
                    value={formData.ville}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pays *
                  </label>
                  <select
                    name="pays"
                    value={formData.pays}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none bg-white"
                  >
                    <option value="Bénin">Bénin</option>
                    <option value="Togo">Togo</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={getCurrentLocation}
                className="w-full bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <HiMapPin className="w-5 h-5" />
                <span>Utiliser ma localisation GPS</span>
              </button>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <HiCheckCircle className="w-5 h-5" />
                  <span>Enregistrer</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <HiXMark className="w-5 h-5" />
                  <span>Annuler</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Adresse</p>
                <p className="text-lg font-semibold text-gray-900">{location.adresse}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Ville</p>
                  <p className="text-lg font-semibold text-gray-900">{location.ville}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Pays</p>
                  <p className="text-lg font-semibold text-gray-900">{location.pays}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Latitude</p>
                  <p className="text-lg font-semibold text-gray-900">{location.latitude.toFixed(6)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Longitude</p>
                  <p className="text-lg font-semibold text-gray-900">{location.longitude.toFixed(6)}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Carte (placeholder) */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Carte</h2>
          <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <HiMapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Carte Mapbox</p>
              <p className="text-sm text-gray-400 mt-1">(À intégrer)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalisationGaragiste;
