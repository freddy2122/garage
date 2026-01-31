import React, { useState, useRef } from 'react';
import { 
  HiBuildingOffice,
  HiMapPin,
  HiPhone,
  HiEnvelope,
  HiChevronRight,
  HiChevronLeft,
  HiCheckCircle
} from 'react-icons/hi2';
import MapboxMap from '../../components/MapboxMap/MapboxMap';
import { apiFetch } from '../../lib/api';

const InscriptionGaragiste = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    pays: '',
    raisonSociale: '',
    rccmIfu: '',
    telephone: '',
    email: '',
    password: '',
    confirmPassword: '',
    adresse: '',
    ville: '',
    services: [],
    description: '',
    horaires: ''
  });

  const [location, setLocation] = useState({ lat: null, lng: null });
  const [submitting, setSubmitting] = useState(false);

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

  const validateStep = (step) => {
    switch(step) {
      case 1:
        return formData.pays && formData.raisonSociale && formData.rccmIfu && formData.telephone && formData.email && formData.password && formData.confirmPassword;
      case 2:
        return formData.adresse && formData.ville;
      case 3:
        return formData.services.length > 0;
      case 4:
        return true; // Description et horaires sont optionnels
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 1 && formData.password !== formData.confirmPassword) {
        alert('Les mots de passe ne correspondent pas.');
        return;
      }
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      alert('Veuillez remplir tous les champs obligatoires de cette étape.');
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }

    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('type', 'garage');
      fd.append('pays', formData.pays);
      fd.append('raison_sociale', formData.raisonSociale);
      fd.append('rccm_ifu', formData.rccmIfu);
      fd.append('telephone', formData.telephone);
      fd.append('email', formData.email);
      fd.append('password', formData.password);
      fd.append('adresse', formData.adresse);
      fd.append('ville', formData.ville);

      if (Array.isArray(formData.services)) {
        formData.services.forEach((s) => fd.append('services[]', s));
      }
      if (formData.description) fd.append('description', formData.description);
      if (formData.horaires) fd.append('horaires', formData.horaires);

      if (location.lat != null && location.lng != null) {
        fd.append('latitude', String(location.lat));
        fd.append('longitude', String(location.lng));
      }

      await apiFetch('/api/garage/register', {
        method: 'POST',
        body: fd,
      });

      alert('Inscription envoyée avec succès ! Votre compte sera validé sous 48h après vérification de vos informations.');
      // Rediriger vers la page de connexion
      window.location.href = '/garagiste/login';
    } catch (err) {
      console.error(err);
      alert(err?.data?.message || err.message || 'Erreur lors de l\'inscription');
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: 'Informations de base', icon: HiBuildingOffice },
    { number: 2, title: 'Localisation', icon: HiMapPin },
    { number: 3, title: 'Services', icon: HiCheckCircle },
    { number: 4, title: 'Description', icon: HiEnvelope }
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Inscription Garage
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">
            Rejoignez notre réseau de professionnels
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center flex-1">
                    <div className={`
                      w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all
                      ${isActive ? 'bg-joyce-orange text-white scale-110' : ''}
                      ${isCompleted ? 'bg-green-500 text-white' : ''}
                      ${!isActive && !isCompleted ? 'bg-gray-200 text-gray-500' : ''}
                    `}>
                      {isCompleted ? (
                        <HiCheckCircle className="w-6 h-6" />
                      ) : (
                        <StepIcon className="w-6 h-6" />
                      )}
                    </div>
                    <span className={`text-xs font-semibold text-center ${isActive ? 'text-joyce-orange' : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`
                      flex-1 h-1 mx-2 transition-all
                      ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
                    `}></div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {/* Étape 1: Informations de base */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <HiBuildingOffice className="w-6 h-6 text-joyce-orange mr-2" />
                Informations de base
              </h2>
              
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
                  <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                  <option value="Bénin">Bénin</option>
                  <option value="Togo">Togo</option>
                  <option value="Sénégal">Sénégal</option>
                  <option value="Burkina Faso">Burkina Faso</option>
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
                  RCCM / IFU *
                </label>
                <input
                  type="text"
                  name="rccmIfu"
                  value={formData.rccmIfu}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  placeholder="Numéro RCCM ou IFU"
                />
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
                      placeholder="+225 XX XX XX XX"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mot de passe *
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                    placeholder="Au moins 8 caractères"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirmer le mot de passe *
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                    placeholder="Confirmez votre mot de passe"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Étape 2: Localisation */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <HiMapPin className="w-6 h-6 text-joyce-orange mr-2" />
                Localisation
              </h2>
              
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
                  placeholder="Ex: Abidjan, Yopougon..."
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

              <div className="h-64 rounded-lg overflow-hidden relative border border-gray-200">
                <MapboxMap
                  initialLat={location.lat ?? 5.3600}
                  initialLng={location.lng ?? -4.0083}
                  editable={true}
                  onLocationChange={(loc) => setLocation(loc)}
                />
              </div>
            </div>
          )}

          {/* Étape 3: Services */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <HiCheckCircle className="w-6 h-6 text-joyce-orange mr-2" />
                Services proposés
              </h2>
              <p className="text-gray-600 mb-4">
                Sélectionnez les services que vous proposez (au moins un service requis) *
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {servicesOptions.map((service) => (
                  <label key={service} className="flex items-center space-x-2 cursor-pointer p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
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
              {formData.services.length === 0 && (
                <p className="text-sm text-red-500">Veuillez sélectionner au moins un service</p>
              )}
            </div>
          )}

          {/* Étape 4: Description */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <HiEnvelope className="w-6 h-6 text-joyce-orange mr-2" />
                Description et horaires
              </h2>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description de votre garage (optionnel)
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

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Horaires d'ouverture (optionnel)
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

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Important :</strong> Votre compte sera validé manuellement par notre équipe sous 48h après vérification de vos informations professionnelles. Vous recevrez un email de confirmation une fois validé.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                currentStep === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
            >
              <HiChevronLeft className="w-5 h-5" />
              <span>Précédent</span>
            </button>

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center space-x-2 bg-joyce-orange hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <span>Suivant</span>
                <HiChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <HiCheckCircle className="w-5 h-5" />
                    <span>Soumettre l'inscription</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default InscriptionGaragiste;
