import React, { useEffect, useState } from 'react';
import { 
  HiBuildingOffice,
  HiPencil,
  HiCheckCircle,
  HiXMark,
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiClock,
  HiDocumentText,
  HiPhoto,
  HiCamera
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getGarageToken } from '../../lib/auth';

const ProfilGaragiste = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [garagePhoto, setGaragePhoto] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  
  const [profil, setProfil] = useState({
    raisonSociale: 'Garage Auto Excellence',
    rccmIfu: 'BJ-123-456-7890-AB',
    pays: 'Bénin',
    telephone: '+229 96 45 23 10',
    email: 'contact@garage-excellence.bj',
    adresse: '123 Avenue de la République',
    ville: 'Cotonou',
    description: 'Garage spécialisé dans la réparation automobile depuis 2010. Nous offrons des services de qualité avec des professionnels expérimentés.',
    horaires: 'Lun-Ven: 8h-18h\nSam: 9h-13h\nDim: Fermé'
  });

  const [formData, setFormData] = useState({ ...profil });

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
        raisonSociale: g.raison_sociale || '',
        rccmIfu: g.rccm_ifu || '',
        pays: g.pays || '',
        telephone: g.telephone || '',
        email: g.email || '',
        adresse: g.adresse || '',
        ville: g.ville || '',
        description: g.description || '',
        horaires: g.horaires || '',
      };

      setProfil(next);
      setFormData(next);
      setGaragePhoto(g.photo_url || null);
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur chargement profil');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMe();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const run = async () => {
      const token = getGarageToken();
      if (!token) return;

      setLoading(true);
      try {
        const payload = {
          raison_sociale: formData.raisonSociale,
          rccm_ifu: formData.rccmIfu,
          pays: formData.pays,
          telephone: formData.telephone,
          email: formData.email,
          adresse: formData.adresse,
          ville: formData.ville,
          description: formData.description,
          horaires: formData.horaires,
        };

        await apiFetch('/api/garage/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...authHeader(token),
          },
          body: JSON.stringify(payload),
        });

        setProfil({ ...formData });
        setIsEditing(false);
        alert('Profil mis à jour avec succès !');
      } catch (e) {
        console.error(e);
        alert(e?.data?.message || e.message || 'Erreur mise à jour profil');
      } finally {
        setLoading(false);
      }
    };

    run();
  };

  const handleCancel = () => {
    setFormData({ ...profil });
    setIsEditing(false);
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
          ...authHeader(token),
        },
        body: formData,
      });

      setGaragePhoto(data.garage?.photo_url || null);
      alert('Photo mise à jour avec succès !');
      loadMe(); // Rafraîchir les données
    } catch (e) {
      console.error(e);
      alert(e?.data?.message || e.message || 'Erreur lors de l\'upload de la photo');
    } finally {
      setUploadingPhoto(false);
      // Réinitialiser l'input file
      e.target.value = '';
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Mon profil
        </h1>
        <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
        <p className="text-xl text-gray-600">
          Gérez les informations de votre garage
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-2 space-y-6">
          {/* Photo du garage */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <HiPhoto className="w-6 h-6 text-joyce-orange mr-2" />
              Photo du garage
            </h2>

            <div className="space-y-4">
              {garagePhoto ? (
                <div className="relative">
                  <img
                    src={garagePhoto}
                    alt="Photo du garage"
                    className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    onClick={() => document.getElementById('photo-upload-profile').click()}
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
                    htmlFor="photo-upload-profile"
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
                </div>
              )}
              <input
                id="photo-upload-profile"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
                disabled={uploadingPhoto}
              />
              <p className="text-xs text-gray-500 text-center">
                Formats acceptés : JPG, PNG, WebP (max 5MB)
              </p>
            </div>
          </div>

          {/* Informations générales */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiBuildingOffice className="w-6 h-6 text-joyce-orange mr-2" />
                Informations générales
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
                    Raison sociale *
                  </label>
                  <input
                    type="text"
                    name="raisonSociale"
                    value={formData.raisonSociale}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Adresse *
                    </label>
                    <input
                      type="text"
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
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
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none resize-none"
                    placeholder="Décrivez votre garage..."
                  />
                </div>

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
                    placeholder="Ex: Lun-Ven: 8h-18h"
                  />
                </div>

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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Raison sociale</p>
                    <p className="text-lg font-semibold text-gray-900">{profil.raisonSociale}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">RCCM / IFU</p>
                    <p className="text-lg font-semibold text-gray-900">{profil.rccmIfu}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-2">
                    <HiPhone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Téléphone</p>
                      <p className="text-lg font-semibold text-gray-900">{profil.telephone}</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-2">
                    <HiEnvelope className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="text-lg font-semibold text-gray-900">{profil.email}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-2">
                  <HiMapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Adresse</p>
                    <p className="text-lg font-semibold text-gray-900">{profil.adresse}, {profil.ville}</p>
                  </div>
                </div>
                {profil.description && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Description</p>
                    <p className="text-gray-900 whitespace-pre-line">{profil.description}</p>
                  </div>
                )}
                {profil.horaires && (
                  <div className="bg-gray-50 rounded-lg p-4 flex items-start space-x-2">
                    <HiClock className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Horaires</p>
                      <p className="text-gray-900 whitespace-pre-line">{profil.horaires}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Infos complémentaires */}
        <div className="space-y-6">
          {/* Statut du compte */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statut du compte</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Statut</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Actif
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Abonnement</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  Premium
                </span>
              </div>
            </div>
          </div>

          {/* Document légal */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <HiDocumentText className="w-5 h-5 text-joyce-orange mr-2" />
              Document légal
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <HiDocumentText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">RCCM-2024.pdf</p>
              <button className="mt-3 text-joyce-blue hover:text-joyce-orange text-sm font-medium">
                Télécharger
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilGaragiste;
