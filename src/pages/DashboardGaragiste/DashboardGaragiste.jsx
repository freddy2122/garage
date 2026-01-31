import React, { useEffect, useState } from 'react';
import { 
  HiMapPin,
  HiMicrophone,
  HiPlay,
  HiStopCircle,
  HiXMark,
  HiPencil,
  HiCheckCircle,
  HiClock,
  HiUserGroup,
  HiStar,
  HiArrowPath,
  HiEye,
  HiPhoto,
  HiCamera,
  HiCreditCard,
  HiSparkles
} from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import MapboxMap from '../../components/MapboxMap/MapboxMap';
import { apiFetch, authHeader } from '../../lib/api';
import { getGarageToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const DashboardGaragiste = () => {
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState({
    lat: 5.3600,
    lng: -4.0083,
    address: 'Abidjan, Côte d\'Ivoire'
  });
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = React.useRef(null);
  
  // Données du dashboard
  const [stats, setStats] = useState({});
  const [demandesRecentes, setDemandesRecentes] = useState([]);
  const [servicesPopulaires, setServicesPopulaires] = useState([]);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [garagePhoto, setGaragePhoto] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);

  // Récupérer le token d'authentification
  const getAuthHeaders = () => {
    const token = getGarageToken();
    return token ? authHeader(token) : {};
  };

  // Charger les données du dashboard
  const fetchDashboard = async () => {
    const token = getGarageToken();
    if (!token) return;

    setLoading(true);
    setError(null);
    try {
      const response = await apiFetch('/api/garage/dashboard', {
        headers: getAuthHeaders()
      });
      
      setStats(response.stats_demandes);
      setDemandesRecentes(response.demandes_recentes);
      setServicesPopulaires(response.services_populaires);
      
      // Mettre à jour la localisation si disponible
      if (response.garage) {
        const g = response.garage;
        setLocation({
          lat: g.latitude != null ? parseFloat(g.latitude) : 5.3600,
          lng: g.longitude != null ? parseFloat(g.longitude) : -4.0083,
          address: g.adresse || '',
        });
        setGaragePhoto(g.photo_url || null);
      }
      
      // Charger le statut de l'abonnement
      loadSubscriptionStatus();
    } catch (e) {
      console.error(e);
      setError(e?.data?.message || e.message || 'Erreur lors du chargement du dashboard');
    } finally {
      setLoading(false);
    }
  };

  const loadMe = async () => {
    const token = getGarageToken();
    if (!token) return;

    setLoading(true);
    try {
      const data = await apiFetch('/api/garage/me', {
        headers: getAuthHeaders(),
      });

      const g = data?.garage;
      if (!g) return;

      setLocation({
        lat: g.latitude != null ? parseFloat(g.latitude) : 5.3600,
        lng: g.longitude != null ? parseFloat(g.longitude) : -4.0083,
        address: g.adresse || '',
      });
      setGaragePhoto(g.photo_url || null);
    } catch (e) {
      console.error(e);
      setError(e?.data?.message || e.message || 'Erreur chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const startRecording = () => {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        const chunks = [];

        mediaRecorder.ondataavailable = (e) => {
          chunks.push(e.data);
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
        };

        mediaRecorder.start();
        setIsRecording(true);
      })
      .catch(err => {
        console.error('Erreur d\'accès au microphone:', err);
        alert('Impossible d\'accéder au microphone.');
      });
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const deleteAudio = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
  };

  const updateLocation = () => {
    const run = async () => {
      const token = getGarageToken();
      if (!token) return;

      setLoading(true);
      try {
        await apiFetch('/api/garage/location', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          body: JSON.stringify({
            latitude: location.lat,
            longitude: location.lng,
            adresse: location.address,
          }),
        });

        setIsEditingLocation(false);
        setSuccessMessage('Localisation mise à jour avec succès !');
        setShowSuccess(true);
      } catch (e) {
        console.error(e);
        setError(e?.data?.message || e.message || 'Erreur mise à jour');
      } finally {
        setLoading(false);
      }
    };

    run();
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La photo ne doit pas dépasser 5MB');
      return;
    }

    // Vérifier le type
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image valide');
      return;
    }

    const token = getGarageToken();
    if (!token) return;

    setUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append('photo', file);

      const data = await apiFetch('/api/garage/photo', {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
        body: formData,
      });

      setGaragePhoto(data.garage?.photo_url || null);
      setSuccessMessage('Photo mise à jour avec succès !');
      setShowSuccess(true);
      fetchDashboard(); // Rafraîchir les données
    } catch (e) {
      console.error(e);
      setError(e?.data?.message || e.message || 'Erreur lors de l\'upload de la photo');
    } finally {
      setUploadingPhoto(false);
      // Réinitialiser l'input file
      e.target.value = '';
    }
  };

  return (
    <div className="w-full">
      <SuccessTooltip 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Tableau de bord
              </h1>
              <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
              <p className="text-xl text-gray-600">
                Gérez votre profil et vos demandes
              </p>
            </div>
            
            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
            >
              <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              <span>Rafraîchir</span>
            </button>
          </div>
        </div>

        {/* Statistiques */}
        {loading ? (
          <div className="py-12 text-center text-gray-500">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-joyce-orange"></div>
            <p className="mt-4">Chargement du dashboard...</p>
          </div>
        ) : error ? (
          <div className="py-12 text-center text-red-500">
            <p>{error}</p>
            <button
              onClick={fetchDashboard}
              className="mt-4 px-4 py-2 bg-joyce-orange text-white rounded-lg hover:bg-orange-600 flex items-center space-x-2 mx-auto"
            >
              <HiArrowPath className="w-5 h-5" />
              <span>Réessayer</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Nouvelles demandes</p>
                    <p className="text-3xl font-bold text-gray-900">{stats?.nouvelles || 0}</p>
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
                    <p className="text-3xl font-bold text-gray-900">{stats?.en_cours || 0}</p>
                  </div>
                  <div className="bg-orange-100 p-3 rounded-full">
                    <HiUserGroup className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Terminées</p>
                    <p className="text-3xl font-bold text-gray-900">{stats?.terminees || 0}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <HiCheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Total demandes</p>
                    <p className="text-3xl font-bold text-gray-900">{stats?.total || 0}</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-full">
                    <HiStar className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

          {/* Section Abonnement */}
          <div className="bg-gradient-to-r from-joyce-orange to-orange-600 rounded-xl shadow-lg p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="bg-white bg-opacity-20 p-4 rounded-full">
                  <HiCreditCard className="w-8 h-8 text-white" />
                </div>
                <div>
                  {subscriptionStatus?.is_active ? (
                    <>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        Abonnement {subscriptionStatus.subscription_tier === 'premium' ? 'Premium' : 'Standard'} actif
                      </h3>
                      <p className="text-white text-opacity-90">
                        Valide jusqu'au {new Date(subscriptionStatus.subscription_end_date).toLocaleDateString('fr-FR')}
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        Boostez votre visibilité
                      </h3>
                      <p className="text-white text-opacity-90">
                        Abonnez-vous pour apparaître en priorité dans les résultats de recherche
                      </p>
                    </>
                  )}
                </div>
              </div>
              <Link
                to="/garagiste/abonnement"
                className="bg-white text-joyce-orange font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-2 shadow-lg"
              >
                {subscriptionStatus?.is_active ? (
                  <>
                    <HiSparkles className="w-5 h-5" />
                    <span>Gérer mon abonnement</span>
                  </>
                ) : (
                  <>
                    <HiCreditCard className="w-5 h-5" />
                    <span>S'abonner maintenant</span>
                  </>
                )}
              </Link>
            </div>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Photo du garage */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiPhoto className="w-6 h-6 text-joyce-orange mr-2" />
                Photo du garage
              </h2>
            </div>

            <div className="space-y-4">
              {garagePhoto ? (
                <div className="relative">
                  <img
                    src={garagePhoto}
                    alt="Photo du garage"
                    className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    onClick={() => document.getElementById('photo-upload').click()}
                    disabled={uploadingPhoto}
                    className="absolute bottom-4 right-4 bg-joyce-orange hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-colors disabled:opacity-50"
                    title="Changer la photo"
                  >
                    <HiCamera className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <HiPhoto className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Aucune photo pour le moment</p>
                  <label
                    htmlFor="photo-upload"
                    className={`inline-flex items-center justify-center px-6 py-3 bg-joyce-orange hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors cursor-pointer ${
                      uploadingPhoto ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {uploadingPhoto ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        <span>Upload en cours...</span>
                      </>
                    ) : (
                      <>
                        <HiCamera className="w-5 h-5 mr-2" />
                        <span>Ajouter une photo</span>
                      </>
                    )}
                  </label>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    disabled={uploadingPhoto}
                  />
                </div>
              )}
              {!garagePhoto && (
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  disabled={uploadingPhoto}
                />
              )}
              <p className="text-xs text-gray-500 text-center">
                Formats acceptés : JPG, PNG, WebP (max 5MB)
              </p>
            </div>
          </div>

          {/* Gestion de la localisation */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiMapPin className="w-6 h-6 text-joyce-orange mr-2" />
                Localisation
              </h2>
              {!isEditingLocation && (
                <button
                  onClick={() => setIsEditingLocation(true)}
                  className="text-joyce-blue hover:text-joyce-orange flex items-center space-x-2"
                >
                  <HiPencil className="w-5 h-5" />
                  <span>Modifier</span>
                </button>
              )}
            </div>

            {isEditingLocation ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={location.address}
                    onChange={(e) => setLocation({ ...location, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Latitude
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={location.lat}
                      onChange={(e) => setLocation({ ...location, lat: parseFloat(e.target.value) })}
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
                      value={location.lng}
                      onChange={(e) => setLocation({ ...location, lng: parseFloat(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                    />
                  </div>
                </div>

                <div className="h-64 rounded-lg overflow-hidden relative border border-gray-200">
                  <MapboxMap
                    initialLat={location.lat}
                    initialLng={location.lng}
                    editable={true}
                    onLocationChange={(loc) => setLocation({ ...location, lat: loc.lat, lng: loc.lng })}
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={updateLocation}
                    disabled={loading}
                    className="flex-1 bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Enregistrer
                  </button>
                  <button
                    onClick={() => setIsEditingLocation(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-gray-700 mb-4">{location.address}</p>
                <p className="text-sm text-gray-500 mb-4">
                  Coordonnées : {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </p>
                <div className="h-64 rounded-lg overflow-hidden relative border border-gray-200">
                  <MapboxMap
                    initialLat={location.lat}
                    initialLng={location.lng}
                    markerPosition={{ lat: location.lat, lng: location.lng }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Description audio */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <HiMicrophone className="w-6 h-6 text-joyce-orange mr-2" />
              Description audio
            </h2>

            {!audioUrl ? (
              <div className="space-y-4">
                <p className="text-gray-600 text-sm mb-4">
                  Enregistrez ou modifiez la description audio de votre garage
                </p>
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <HiMicrophone className="w-5 h-5" />
                    <span>Commencer l'enregistrement</span>
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <HiStopCircle className="w-5 h-5" />
                    <span>Arrêter l'enregistrement</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <HiPlay className="w-6 h-6 text-joyce-blue" />
                      <span className="font-semibold">Enregistrement actuel</span>
                    </div>
                    <button
                      onClick={deleteAudio}
                      className="text-red-500 hover:text-red-600"
                    >
                      <HiXMark className="w-6 h-6" />
                    </button>
                  </div>
                  <audio controls src={audioUrl} className="w-full"></audio>
                </div>
                <button
                  onClick={deleteAudio}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Supprimer et réenregistrer
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Section demandes récentes */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Demandes récentes
          </h2>
          {demandesRecentes.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>Aucune nouvelle demande pour le moment</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Localisation</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {demandesRecentes.map((demande) => (
                    <tr key={demande.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{demande.nom_client}</p>
                          <p className="text-sm text-gray-600">{demande.telephone_client}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{demande.service}</td>
                      <td className="py-3 px-4 text-gray-600">{demande.ville}</td>
                      <td className="py-3 px-4 text-gray-600">
                        {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          demande.statut === 'nouvelle' ? 'bg-blue-100 text-blue-800' :
                          demande.statut === 'en-cours' ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {demande.statut === 'nouvelle' ? 'Nouvelle' :
                           demande.statut === 'en-cours' ? 'En cours' : 'Terminée'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          className="p-2 text-joyce-blue hover:bg-blue-50 rounded-lg"
                          title="Voir détails"
                        >
                          <HiEye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardGaragiste;
