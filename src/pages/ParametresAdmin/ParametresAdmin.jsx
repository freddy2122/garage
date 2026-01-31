import React, { useState, useEffect, useMemo } from 'react';
import { HiCog6Tooth, HiShieldCheck, HiKey, HiArrowPath, HiDocumentText } from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { getAdminToken } from '../../lib/auth';
import SuccessTooltip from '../../components/SuccessTooltip/SuccessTooltip';

const ParametresAdmin = () => {
  const [values, setValues] = useState({
    general: {
      nom_plateforme: 'JOYCE',
      email_support: 'support@joyce.local',
      timeout_session: 60,
      mode_maintenance: false,
    },
    securite: {
      cles_tokens: {
        mapbox_public_key: '',
        stripe_public_key: '',
      }
    },
    journalisation: {
      activer_logs: true,
      activer_exports: false,
      niveau_logs: 'info',
    }
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Récupérer le token d'authentification
  const getAuthHeaders = () => {
    const token = getAdminToken();
    return token ? authHeader(token) : {};
  };

  // Charger les paramètres depuis l'API
  const fetchParametres = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFetch('/api/admin/parametres', {
        headers: getAuthHeaders()
      });
      
      setValues(response.parametres);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des paramètres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParametres();
  }, []);

  const errors = useMemo(() => {
    const e = {};

    if (!values.general?.nom_plateforme || values.general.nom_plateforme.trim().length < 2) {
      e.nom_plateforme = 'Nom invalide';
    }

    if (!values.general?.email_support || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.general.email_support)) {
      e.email_support = 'Email invalide';
    }

    if (!Number.isFinite(Number(values.general?.timeout_session)) || Number(values.general.timeout_session) < 5) {
      e.timeout_session = 'Min: 5 minutes';
    }

    return e;
  }, [values]);

  const onChange = (category, field) => (e) => {
    const nextValue = e?.target?.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ 
      ...v, 
      [category]: {
        ...v[category],
        [field]: nextValue
      }
    }));
  };

  const onChangeNested = (category, subCategory, field) => (e) => {
    const nextValue = e?.target?.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ 
      ...v, 
      [category]: {
        ...v[category],
        [subCategory]: {
          ...v[category][subCategory],
          [field]: nextValue
        }
      }
    }));
  };

  const onSave = async (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      setError('Corrigez les erreurs avant de sauvegarder.');
      return;
    }

    try {
      setSaving(true);
      setError(null);
      
      await apiFetch('/api/admin/parametres', {
        method: 'PUT',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(values)
      });
      
      setSuccessMessage('Paramètres sauvegardés avec succès');
      setShowSuccess(true);
    } catch (err) {
      setError(err.message || 'Erreur lors de la sauvegarde des paramètres');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full">
      <SuccessTooltip 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Paramètres</h1>
            <div className="w-24 h-1 bg-red-600 mb-4"></div>
            <p className="text-xl text-gray-600">Configuration de l'administration</p>
          </div>
          
          <button
            onClick={fetchParametres}
            disabled={loading}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            <span>Rafraîchir</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-gray-500">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <p className="mt-4">Chargement des paramètres...</p>
        </div>
      ) : error ? (
        <div className="py-12 text-center text-red-500">
          <p>{error}</p>
          <button
            onClick={fetchParametres}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center space-x-2 mx-auto"
          >
            <HiArrowPath className="w-5 h-5" />
            <span>Réessayer</span>
          </button>
        </div>
      ) : (
        <form onSubmit={onSave} className="space-y-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <HiCog6Tooth className="w-6 h-6 text-red-600 mr-2" />
            Général
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom plateforme</label>
              <input
                type="text"
                value={values.general?.nom_plateforme || ''}
                onChange={onChange('general', 'nom_plateforme')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none ${
                  errors.nom_plateforme ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.nom_plateforme && <p className="mt-1 text-sm text-red-600">{errors.nom_plateforme}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email support</label>
              <input
                type="email"
                value={values.general?.email_support || ''}
                onChange={onChange('general', 'email_support')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none ${
                  errors.email_support ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.email_support && <p className="mt-1 text-sm text-red-600">{errors.email_support}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timeout session (minutes)</label>
              <input
                type="number"
                min="5"
                value={values.general?.timeout_session || ''}
                onChange={onChange('general', 'timeout_session')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none ${
                  errors.timeout_session ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.timeout_session && (
                <p className="mt-1 text-sm text-red-600">{errors.timeout_session}</p>
              )}
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <p className="font-semibold text-gray-900">Mode maintenance</p>
                <p className="text-sm text-gray-600">Désactive l'accès public</p>
              </div>
              <input
                type="checkbox"
                checked={values.general?.mode_maintenance || false}
                onChange={onChange('general', 'mode_maintenance')}
                className="h-5 w-5"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <HiShieldCheck className="w-6 h-6 text-red-600 mr-2" />
            Sécurité
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-2 mb-4">
                  <HiKey className="w-5 h-5 text-gray-600" />
                  <p className="font-semibold text-gray-900">Clés / Tokens</p>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mapbox Public Key</label>
                    <input
                      type="text"
                      value={values.securite?.cles_tokens?.mapbox_public_key || ''}
                      onChange={onChangeNested('securite', 'cles_tokens', 'mapbox_public_key')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                      placeholder="pk.xxxxxxxxx..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stripe Public Key</label>
                    <input
                      type="text"
                      value={values.securite?.cles_tokens?.stripe_public_key || ''}
                      onChange={onChangeNested('securite', 'cles_tokens', 'stripe_public_key')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                      placeholder="pk.xxxxxxxxx..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-2 mb-4">
                  <HiDocumentText className="w-5 h-5 text-gray-600" />
                  <p className="font-semibold text-gray-900">Journalisation</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Activer les logs</label>
                    <input
                      type="checkbox"
                      checked={values.journalisation?.activer_logs || false}
                      onChange={onChange('journalisation', 'activer_logs')}
                      className="h-4 w-4"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Activer les exports</label>
                    <input
                      type="checkbox"
                      checked={values.journalisation?.activer_exports || false}
                      onChange={onChange('journalisation', 'activer_exports')}
                      className="h-4 w-4"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Niveau de logs</label>
                    <select
                      value={values.journalisation?.niveau_logs || 'info'}
                      onChange={onChange('journalisation', 'niveau_logs')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                    >
                      <option value="debug">Debug</option>
                      <option value="info">Info</option>
                      <option value="warning">Warning</option>
                      <option value="error">Error</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

          <div className="flex items-center justify-between">
            {error && (
              <p className="text-red-600 text-sm">{error}</p>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {saving && (
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              )}
              <span>{saving ? 'Sauvegarde...' : 'Sauvegarder'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ParametresAdmin;
