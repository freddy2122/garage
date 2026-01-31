import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { apiFetch } from '../../lib/api';
import { setGarageToken } from '../../lib/auth';

export default function GaragisteLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [professionalType, setProfessionalType] = useState('garage');

  // Détecter le type depuis l'URL
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/moto/login')) {
      setProfessionalType('moto');
    } else if (path.includes('/vulcanisateur/login')) {
      setProfessionalType('vulcanisateur');
    } else {
      setProfessionalType('garage');
    }
  }, [location.pathname]);

  const getDashboardPath = (type) => {
    if (type === 'moto') return '/moto/dashboard';
    if (type === 'vulcanisateur') return '/vulcanisateur/dashboard';
    return '/garagiste/dashboard';
  };

  const getTitle = () => {
    if (professionalType === 'moto') return 'Connexion Mécanicien Moto';
    if (professionalType === 'vulcanisateur') return 'Connexion Vulcanisateur';
    return 'Connexion Garagiste';
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiFetch('/api/garage/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (data?.token) {
        setGarageToken(data.token);
        // Récupérer le type depuis la réponse ou utiliser celui détecté
        // Le backend devrait retourner le type dans la réponse
        // Pour l'instant, on utilise le type détecté depuis l'URL
        navigate(getDashboardPath(professionalType));
      } else {
        alert('Token manquant');
      }
    } catch (err) {
      console.error(err);
      const status = err?.data?.status;
      if (status) {
        alert(`Connexion refusée: statut ${status}`);
      } else {
        alert(err?.data?.message || err.message || 'Erreur de connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{getTitle()}</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
