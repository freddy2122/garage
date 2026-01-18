import React, { useState } from 'react';
import { 
  HiCog6Tooth,
  HiLockClosed,
  HiBell,
  HiShieldCheck,
  HiKey,
  HiEnvelope,
  HiPhone,
  HiCheckCircle,
  HiXMark
} from 'react-icons/hi2';

const ParametresGaragiste = () => {
  const [activeTab, setActiveTab] = useState('compte'); // compte, securite, notifications
  const [saving, setSaving] = useState(false);

  // États pour les formulaires
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [contactForm, setContactForm] = useState({
    email: 'contact@garage-excellence.bj',
    telephone: '+229 96 45 23 10'
  });

  const [notifications, setNotifications] = useState({
    nouvellesDemandes: true,
    messagesClients: true,
    rappelsPaiement: true,
    newsletter: false
  });

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }
    setSaving(true);
    // Simulation
    setTimeout(() => {
      setSaving(false);
      alert('Mot de passe modifié avec succès !');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }, 1000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    // Simulation
    setTimeout(() => {
      setSaving(false);
      alert('Informations de contact mises à jour !');
    }, 1000);
  };

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const tabs = [
    { id: 'compte', label: 'Compte', icon: HiCog6Tooth },
    { id: 'securite', label: 'Sécurité', icon: HiLockClosed },
    { id: 'notifications', label: 'Notifications', icon: HiBell }
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Paramètres
        </h1>
        <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
        <p className="text-xl text-gray-600">
          Gérez vos préférences et paramètres de compte
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                    ${activeTab === tab.id
                      ? 'bg-joyce-orange text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenu */}
        <div className="lg:col-span-3">
          {/* Tab Compte */}
          {activeTab === 'compte' && (
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiCog6Tooth className="w-6 h-6 text-joyce-orange mr-2" />
                Informations du compte
              </h2>

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <HiEnvelope className="w-4 h-4 inline mr-2" />
                    Email de contact
                  </label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <HiPhone className="w-4 h-4 inline mr-2" />
                    Téléphone de contact
                  </label>
                  <input
                    type="tel"
                    value={contactForm.telephone}
                    onChange={(e) => setContactForm({ ...contactForm, telephone: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                  {saving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Enregistrement...</span>
                    </>
                  ) : (
                    <>
                      <HiCheckCircle className="w-5 h-5" />
                      <span>Enregistrer les modifications</span>
                    </>
                  )}
                </button>
              </form>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Zone de danger</h3>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800 mb-4">
                    La suppression de votre compte est irréversible. Toutes vos données seront supprimées.
                  </p>
                  <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    Supprimer mon compte
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Sécurité */}
          {activeTab === 'securite' && (
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiLockClosed className="w-6 h-6 text-joyce-orange mr-2" />
                Sécurité du compte
              </h2>

              <form onSubmit={handlePasswordSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <HiKey className="w-4 h-4 inline mr-2" />
                    Mot de passe actuel
                  </label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">Minimum 8 caractères</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                  {saving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Enregistrement...</span>
                    </>
                  ) : (
                    <>
                      <HiCheckCircle className="w-5 h-5" />
                      <span>Modifier le mot de passe</span>
                    </>
                  )}
                </button>
              </form>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <HiShieldCheck className="w-5 h-5 text-green-600 mr-2" />
                  Authentification à deux facteurs
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Ajoutez une couche de sécurité supplémentaire à votre compte
                </p>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors">
                  Activer (Bientôt disponible)
                </button>
              </div>
            </div>
          )}

          {/* Tab Notifications */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiBell className="w-6 h-6 text-joyce-orange mr-2" />
                Préférences de notifications
              </h2>

              <p className="text-gray-600">
                Choisissez les types de notifications que vous souhaitez recevoir
              </p>

              <div className="space-y-4">
                {Object.entries({
                  nouvellesDemandes: 'Nouvelles demandes de dépannage',
                  messagesClients: 'Messages des clients',
                  rappelsPaiement: 'Rappels de paiement',
                  newsletter: 'Newsletter et actualités'
                }).map(([key, label]) => (
                  <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">{label}</p>
                      {key === 'newsletter' && (
                        <p className="text-sm text-gray-500 mt-1">Recevez nos actualités par email</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleNotificationChange(key)}
                      className={`
                        relative w-14 h-8 rounded-full transition-colors
                        ${notifications[key] ? 'bg-joyce-orange' : 'bg-gray-300'}
                      `}
                    >
                      <span
                        className={`
                          absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform
                          ${notifications[key] ? 'translate-x-6' : 'translate-x-0'}
                        `}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  alert('Préférences de notifications enregistrées !');
                }}
                className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
              >
                <HiCheckCircle className="w-5 h-5" />
                <span>Enregistrer les préférences</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParametresGaragiste;
