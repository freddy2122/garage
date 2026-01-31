import React, { useEffect, useState } from 'react';
import { 
  HiMapPin,
  HiPencil,
  HiCheckCircle,
  HiXMark
} from 'react-icons/hi2';
import MapboxMap from '../../components/MapboxMap/MapboxMap';
import { apiFetch, authHeader } from '../../lib/api';
import { getGarageToken } from '../../lib/auth';

const LocalisationGaragiste = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState({
    adresse: '123 Avenue de la République',
    ville: 'Cotonou',
    pays: 'Bénin',
    latitude: 6.3694,
    longitude: 2.4240
  });

  const [formData, setFormData] = useState({ ...location });

  const loadMe = async () => {
    const token = getGarageToken();
    if (!token) return;

    setLoading(true);
    try {
      const data = await apiFetch('/api/garage/me', {
        headers: {
          ...authHeader(token),
        },
      });

      const g = data?.garage;
      if (!g) return;

      const next = {
        adresse: g.adresse || '',
        ville: g.ville || '',
        pays: g.pays || '',
        latitude: g.latitude != null ? parseFloat(g.latitude) : null,
        longitude: g.longitude != null ? parseFloat(g.longitude) : null,
      };

      setLocation(next);
      setFormData(next);
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur chargement localisation');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMe();
  }, []);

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

  const geocodeFromAddress = async (payload) => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    if (!token || String(token).includes('.example')) {
      return null;
    }

    const parts = [payload.adresse, payload.ville, payload.pays].filter(Boolean);
    const query = parts.join(', ');
    if (!query.trim()) return null;

    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${encodeURIComponent(token)}&limit=1`;
    const res = await fetch(url);
    if (!res.ok) {
      return null;
    }

    const data = await res.json().catch(() => null);
    const first = Array.isArray(data?.features) ? data.features[0] : null;
    const coords = Array.isArray(first?.center) ? first.center : null;
    if (!coords || coords.length < 2) {
      return null;
    }

    return {
      lng: typeof coords[0] === 'number' ? coords[0] : null,
      lat: typeof coords[1] === 'number' ? coords[1] : null,
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const run = async () => {
      const token = getGarageToken();
      if (!token) return;

      setLoading(true);
      try {
        const basePayload = {
          adresse: formData.adresse,
          ville: formData.ville,
          pays: formData.pays,
        };

        let latitude = Number(formData.latitude);
        let longitude = Number(formData.longitude);

        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          const geo = await geocodeFromAddress(basePayload);
          if (geo && Number.isFinite(geo.lat) && Number.isFinite(geo.lng)) {
            latitude = geo.lat;
            longitude = geo.lng;
            setFormData((prev) => ({
              ...prev,
              latitude: geo.lat,
              longitude: geo.lng,
            }));
          } else {
            latitude = null;
            longitude = null;
          }
        }

        const payload = {
          ...basePayload,
          latitude,
          longitude,
        };

        await apiFetch('/api/garage/location', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...authHeader(token),
          },
          body: JSON.stringify(payload),
        });

        setLocation({
          ...formData,
          latitude,
          longitude,
        });
        setIsEditing(false);
        alert('Localisation mise à jour avec succès !');
      } catch (e) {
        console.error(e);
        alert(e?.data?.message || e.message || 'Erreur mise à jour');
      } finally {
        setLoading(false);
      }
    };

    run();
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

              <div className="h-96 rounded-lg overflow-hidden relative border border-gray-200">
                <MapboxMap
                  initialLat={formData.latitude ?? 5.3600}
                  initialLng={formData.longitude ?? -4.0083}
                  editable={true}
                  onLocationChange={(loc) => setFormData({
                    ...formData,
                    latitude: loc.lat,
                    longitude: loc.lng,
                  })}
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
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="latitude"
                    value={formData.latitude ?? ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="longitude"
                    value={formData.longitude ?? ''}
                    onChange={handleChange}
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
                  disabled={loading}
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
                  <p className="text-lg font-semibold text-gray-900">{Number.isFinite(Number(location.latitude)) ? Number(location.latitude).toFixed(6) : '—'}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Longitude</p>
                  <p className="text-lg font-semibold text-gray-900">{Number.isFinite(Number(location.longitude)) ? Number(location.longitude).toFixed(6) : '—'}</p>
                </div>
              </div>
              <div className="h-96 rounded-lg overflow-hidden relative border border-gray-200">
                <MapboxMap
                  initialLat={location.latitude ?? 5.3600}
                  initialLng={location.longitude ?? -4.0083}
                  markerPosition={{ lat: location.latitude ?? 5.3600, lng: location.longitude ?? -4.0083 }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Carte (placeholder) */}
      </div>
    </div>
  );
};

export default LocalisationGaragiste;
