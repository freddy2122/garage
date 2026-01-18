import React, { useState } from 'react';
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
  HiStar
} from 'react-icons/hi2';

const DashboardGaragiste = () => {
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [location, setLocation] = useState({
    lat: 5.3600,
    lng: -4.0083,
    address: 'Abidjan, Côte d\'Ivoire'
  });
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = React.useRef(null);

  const stats = {
    demandes: 12,
    enCours: 3,
    terminees: 45,
    noteMoyenne: 4.8
  };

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
    // Ici, on enverrait la nouvelle localisation au backend
    setIsEditingLocation(false);
    alert('Localisation mise à jour avec succès !');
  };

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tableau de bord
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
          <p className="text-xl text-gray-600">
            Gérez votre profil et vos demandes
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Nouvelles demandes</p>
                <p className="text-3xl font-bold text-gray-900">{stats.demandes}</p>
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
                <p className="text-3xl font-bold text-gray-900">{stats.enCours}</p>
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
                <p className="text-3xl font-bold text-gray-900">{stats.terminees}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <HiCheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Note moyenne</p>
                <p className="text-3xl font-bold text-gray-900">{stats.noteMoyenne}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <HiStar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <p className="text-gray-500">Carte Mapbox (à intégrer)</p>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={updateLocation}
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
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Carte Mapbox (à intégrer)</p>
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
          <div className="text-center py-12 text-gray-500">
            <p>Aucune nouvelle demande pour le moment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardGaragiste;
