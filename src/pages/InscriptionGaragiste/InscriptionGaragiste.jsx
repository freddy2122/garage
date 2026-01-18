import React, { useState, useRef } from 'react';
import { 
  HiBuildingOffice,
  HiMapPin,
  HiPhone,
  HiEnvelope,
  HiDocumentText,
  HiMicrophone,
  HiStopCircle,
  HiPlay,
  HiXMark,
  HiCloudArrowUp
} from 'react-icons/hi2';

const InscriptionGaragiste = () => {
  const [formData, setFormData] = useState({
    pays: '',
    raisonSociale: '',
    rccmIfu: '',
    telephone: '',
    email: '',
    adresse: '',
    ville: '',
    services: [],
    description: '',
    horaires: ''
  });

  const [legalDocument, setLegalDocument] = useState(null);
  const fileInputRef = useRef(null);

  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const [location, setLocation] = useState({ lat: null, lng: null });

  const servicesOptions = [
    'Dépannage 24/7',
    'Mécanique générale',
    'Carrosserie',
    'Peinture',
    'Climatisation',
    'Freinage',
    'Diagnostic',
    'Contrôle technique',
    'Vidange',
    'Pneus'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter(s => s !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Vérifier le type de fichier (PDF, JPG, PNG)
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (validTypes.includes(file.type)) {
        // Vérifier la taille (max 5MB)
        if (file.size <= 5 * 1024 * 1024) {
          setLegalDocument(file);
        } else {
          alert('Le fichier est trop volumineux. Taille maximum : 5MB');
          e.target.value = '';
        }
      } else {
        alert('Format de fichier non supporté. Formats acceptés : PDF, JPG, PNG');
        e.target.value = '';
      }
    }
  };

  const removeDocument = () => {
    setLegalDocument(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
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
          setAudioBlob(blob);
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
        };

        mediaRecorder.start();
        setIsRecording(true);
      })
      .catch(err => {
        console.error('Erreur d\'accès au microphone:', err);
        alert('Impossible d\'accéder au microphone. Vérifiez les permissions.');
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
    setAudioBlob(null);
    setAudioUrl(null);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
          alert('Impossible d\'obtenir votre localisation. Vous pourrez la renseigner manuellement.');
        }
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Vérifier que le document légal est fourni
    if (!legalDocument) {
      alert('Veuillez fournir un document légal de votre entreprise.');
      return;
    }
    
    // Ici, on enverrait les données au backend avec le document
    // Pour l'instant, simulation
    console.log('Données du formulaire:', formData);
    console.log('Document légal:', legalDocument);
    alert('Inscription envoyée ! Votre compte sera validé sous 48h après vérification de vos informations et de votre document légal.');
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Inscription Garagiste
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">
            Rejoignez notre réseau et bénéficiez de 3 mois d'essai gratuit
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
          {/* Informations professionnelles */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiBuildingOffice className="w-6 h-6 text-joyce-orange mr-2" />
              Informations professionnelles
            </h2>
            
            <div className="space-y-4">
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
                  <option value="">Sélectionnez votre pays</option>
                  <option value="benin">Bénin</option>
                  <option value="togo">Togo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Raison sociale *
                </label>
                <input
                  type="text"
                  name="raisonSociale"
                  value={formData.raisonSociale}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  placeholder="Nom de votre garage"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {formData.pays === 'togo' ? 'RCCM / IFU *' : 'RCCM *'}
                </label>
                <input
                  type="text"
                  name="rccmIfu"
                  value={formData.rccmIfu}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  placeholder={formData.pays === 'togo' ? 'RCCM ou IFU' : 'Numéro RCCM'}
                />
                {formData.pays === 'togo' && (
                  <p className="text-xs text-gray-500 mt-1">Vous pouvez fournir votre RCCM ou votre IFU (Identifiant Fiscal Unique)</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <div className="relative">
                    <HiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                      placeholder={formData.pays === 'benin' ? '+229 XX XX XX XX' : formData.pays === 'togo' ? '+228 XX XX XX XX' : 'Téléphone'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <HiEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                      placeholder="contact@garage.fr"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Document légal */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiDocumentText className="w-6 h-6 text-joyce-orange mr-2" />
              Document légal de l'entreprise *
            </h2>
            
            <p className="text-gray-600 text-sm mb-4">
              Veuillez fournir un document légal justifiant l'existence de votre entreprise 
              (RCCM, IFU, statuts, etc.). Formats acceptés : PDF, JPG, PNG (max 5MB)
            </p>

            <div className="space-y-4">
              {!legalDocument ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-joyce-blue transition-colors">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    required
                    className="hidden"
                    id="legalDocument"
                  />
                  <label
                    htmlFor="legalDocument"
                    className="flex flex-col items-center justify-center cursor-pointer"
                  >
                    <HiCloudArrowUp className="w-12 h-12 text-gray-400 mb-3" />
                    <span className="text-sm font-semibold text-gray-700 mb-1">
                      Cliquez pour télécharger ou glissez-déposez
                    </span>
                    <span className="text-xs text-gray-500">
                      PDF, JPG ou PNG (max 5MB)
                    </span>
                  </label>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <HiDocumentText className="w-8 h-8 text-joyce-blue" />
                      <div>
                        <p className="font-semibold text-gray-900">{legalDocument.name}</p>
                        <p className="text-sm text-gray-500">
                          {(legalDocument.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeDocument}
                      className="text-red-500 hover:text-red-600 p-2"
                      title="Supprimer le document"
                    >
                      <HiXMark className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Localisation */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiMapPin className="w-6 h-6 text-joyce-orange mr-2" />
              Localisation
            </h2>
            
            <div className="space-y-4">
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
                  placeholder={formData.pays === 'benin' ? 'Ex: Cotonou, Porto-Novo...' : formData.pays === 'togo' ? 'Ex: Lomé, Kara...' : 'Ville'}
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="bg-joyce-blue hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <HiMapPin className="w-5 h-5" />
                  <span>Utiliser ma localisation GPS</span>
                </button>
                {location.lat && (
                  <p className="text-sm text-gray-600 mt-2">
                    Coordonnées : {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                  </p>
                )}
              </div>

              {/* Mapbox sera intégré ici */}
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Carte Mapbox (à intégrer)</p>
              </div>
            </div>
          </div>

          {/* Services proposés */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Services proposés *
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {servicesOptions.map((service) => (
                <label key={service} className="flex items-center space-x-2 cursor-pointer p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    value={service}
                    checked={formData.services.includes(service)}
                    onChange={handleChange}
                    className="w-4 h-4 text-joyce-orange focus:ring-joyce-orange rounded"
                  />
                  <span className="text-sm text-gray-700">{service}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description audio */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiMicrophone className="w-6 h-6 text-joyce-orange mr-2" />
              Description audio de votre garage (optionnel)
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              Enregistrez une description vocale de votre garage pour mieux vous présenter aux clients
            </p>
            
            <div className="space-y-4">
              {!audioUrl ? (
                <div className="flex gap-4">
                  {!isRecording ? (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <HiMicrophone className="w-5 h-5" />
                      <span>Commencer l'enregistrement</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <HiStopCircle className="w-5 h-5" />
                      <span>Arrêter l'enregistrement</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <HiPlay className="w-6 h-6 text-joyce-blue" />
                      <span className="font-semibold">Enregistrement terminé</span>
                    </div>
                    <button
                      type="button"
                      onClick={deleteAudio}
                      className="text-red-500 hover:text-red-600"
                    >
                      <HiXMark className="w-6 h-6" />
                    </button>
                  </div>
                  <audio controls src={audioUrl} className="w-full"></audio>
                </div>
              )}
            </div>
          </div>

          {/* Description texte */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description de votre garage
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none resize-none"
              placeholder="Décrivez votre garage, vos spécialités, vos atouts..."
            ></textarea>
          </div>

          {/* Horaires */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Horaires d'ouverture
            </label>
            <textarea
              name="horaires"
              value={formData.horaires}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none resize-none"
              placeholder="Ex: Lun-Ven: 8h-18h, Sam: 9h-12h"
            ></textarea>
          </div>

          {/* Informations */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Important :</strong> Votre compte sera validé manuellement par notre équipe sous 48h après vérification de vos informations professionnelles (RCCM/IFU, document légal). Vous recevrez un email de confirmation une fois validé.
            </p>
          </div>

          {/* Bouton submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Soumettre ma demande d'inscription
            </button>
            <p className="text-sm text-gray-500 text-center mt-4">
              * Champs obligatoires
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InscriptionGaragiste;
