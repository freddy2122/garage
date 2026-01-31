import React, { useState, useEffect } from 'react';
import { 
  HiStar,
  HiUser,
  HiChatBubbleLeftRight,
  HiCheckCircle,
  HiXCircle
} from 'react-icons/hi2';
import { apiFetch } from '../../lib/api';
import { useNavigate } from 'react-router-dom';

const SoumettreTemoignage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom_client: '',
    message: '',
    note: 5,
    garage_id: ''
  });
  const [garages, setGarages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadGarages();
  }, []);

  const loadGarages = async () => {
    try {
      const data = await apiFetch('/api/garages');
      const items = Array.isArray(data?.data) ? data.data : [];
      setGarages(items);
    } catch (e) {
      console.error('Erreur chargement garages:', e);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await apiFetch('/api/temoignages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom_client: formData.nom_client,
          message: formData.message,
          note: parseInt(formData.note),
          garage_id: formData.garage_id || null,
        }),
      });

      setSuccess(true);
      setFormData({
        nom_client: '',
        message: '',
        note: 5,
        garage_id: ''
      });

      setTimeout(() => {
        setSuccess(false);
        navigate('/');
      }, 3000);
    } catch (err) {
      setError(err?.data?.message || err.message || 'Erreur lors de la soumission du témoignage');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Partagez votre expérience
          </h1>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Votre avis nous aide à améliorer nos services. Il sera publié après validation par notre équipe.
          </p>
        </div>

        {/* Message de succès */}
        {success && (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 mb-8 flex items-center space-x-3">
            <HiCheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-green-900 mb-1">Témoignage soumis avec succès !</h3>
              <p className="text-green-700 text-sm">
                Votre témoignage sera publié après validation par notre équipe. Merci pour votre contribution !
              </p>
            </div>
          </div>
        )}

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6 mb-8 flex items-center space-x-3">
            <HiXCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-red-900 mb-1">Erreur</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Formulaire */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom */}
            <div>
              <label htmlFor="nom_client" className="block text-sm font-semibold text-gray-700 mb-2">
                Votre nom *
              </label>
              <div className="relative">
                <HiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  id="nom_client"
                  name="nom_client"
                  value={formData.nom_client}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={255}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  placeholder="Votre nom complet"
                />
              </div>
            </div>

            {/* Garage (optionnel) */}
            <div>
              <label htmlFor="garage_id" className="block text-sm font-semibold text-gray-700 mb-2">
                Garage concerné (optionnel)
              </label>
              <select
                id="garage_id"
                name="garage_id"
                value={formData.garage_id}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none bg-white"
              >
                <option value="">Aucun garage spécifique</option>
                {garages.map((garage) => (
                  <option key={garage.id} value={garage.id}>
                    {garage.raison_sociale} - {garage.ville}
                  </option>
                ))}
              </select>
            </div>

            {/* Note */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Votre note *
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({...formData, note: star})}
                    className="focus:outline-none"
                  >
                    <HiStar
                      className={`w-10 h-10 transition-colors ${
                        star <= formData.note
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-4 text-gray-600 font-medium">
                  {formData.note} / 5
                </span>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Votre témoignage *
              </label>
              <div className="relative">
                <HiChatBubbleLeftRight className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={6}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none resize-none"
                  placeholder="Partagez votre expérience avec nos services (minimum 10 caractères)..."
                ></textarea>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {formData.message.length} / 1000 caractères
              </p>
            </div>

            {/* Bouton submit */}
            <div>
              <button
                type="submit"
                disabled={submitting || success}
                className={`w-full bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 ${
                  submitting || success ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <HiChatBubbleLeftRight className="w-5 h-5" />
                    <span>Envoyer mon témoignage</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-gray-500 text-center">
              * Champs obligatoires. Votre témoignage sera publié après validation par notre équipe.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SoumettreTemoignage;
