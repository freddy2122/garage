import React from 'react';
import { HiShieldCheck, HiEnvelope, HiLockClosed, HiUser, HiDocumentText } from 'react-icons/hi2';

const Confidentialite = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <HiShieldCheck className="w-8 h-8 text-joyce-blue" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Politique de Confidentialité
            </h1>
          </div>
          <p className="text-gray-600">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Contenu */}
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Introduction
            </h2>
            <p className="text-gray-700 mb-3">
              JOYCE s'engage à protéger la confidentialité et la sécurité des données personnelles de ses utilisateurs. Cette politique de confidentialité explique comment nous collectons, utilisons, stockons et protégeons vos informations personnelles.
            </p>
            <p className="text-gray-700">
              En utilisant notre plateforme, vous acceptez les pratiques décrites dans cette politique.
            </p>
          </section>

          {/* Données collectées */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiUser className="w-6 h-6 text-joyce-orange mr-2" />
              2. Données personnelles collectées
            </h2>
            <p className="text-gray-700 mb-3">
              Nous collectons les données suivantes :
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Pour les clients :</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone</li>
                  <li>Adresse postale (pour la géolocalisation)</li>
                  <li>Informations sur votre véhicule</li>
                  <li>Historique des demandes de service</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Pour les garagistes :</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Informations professionnelles (raison sociale, SIRET, etc.)</li>
                  <li>Coordonnées de contact</li>
                  <li>Localisation du garage</li>
                  <li>Services proposés</li>
                  <li>Tarifs et disponibilités</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Utilisation des données */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Utilisation des données personnelles
            </h2>
            <p className="text-gray-700 mb-3">
              Vos données personnelles sont utilisées pour :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Faciliter la mise en relation entre clients et garagistes</li>
              <li>Permettre la géolocalisation pour trouver les garagistes proches</li>
              <li>Gérer les commandes et transactions</li>
              <li>Améliorer nos services et votre expérience utilisateur</li>
              <li>Vous envoyer des communications importantes concernant votre compte</li>
              <li>Respecter nos obligations légales et réglementaires</li>
              <li>Prévenir la fraude et assurer la sécurité de la plateforme</li>
            </ul>
          </section>

          {/* Base légale */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Base légale du traitement
            </h2>
            <p className="text-gray-700 mb-3">
              Le traitement de vos données personnelles est basé sur :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li><strong>Votre consentement</strong> : pour l'envoi de communications marketing</li>
              <li><strong>L'exécution d'un contrat</strong> : pour la mise en relation et les transactions</li>
              <li><strong>L'intérêt légitime</strong> : pour améliorer nos services et prévenir la fraude</li>
              <li><strong>Les obligations légales</strong> : pour respecter la réglementation en vigueur</li>
            </ul>
          </section>

          {/* Partage des données */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiLockClosed className="w-6 h-6 text-joyce-orange mr-2" />
              5. Partage des données
            </h2>
            <p className="text-gray-700 mb-3">
              Vos données peuvent être partagées avec :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li><strong>Les garagistes partenaires</strong> : pour permettre la mise en relation (nom, localisation, type de panne)</li>
              <li><strong>Les prestataires de services</strong> : hébergement, paiement, analyse (sous contrat de confidentialité)</li>
              <li><strong>Les autorités compétentes</strong> : en cas d'obligation légale</li>
            </ul>
            <p className="text-gray-700 mt-4">
              Nous ne vendons jamais vos données personnelles à des tiers à des fins commerciales.
            </p>
          </section>

          {/* Conservation des données */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Durée de conservation
            </h2>
            <p className="text-gray-700 mb-3">
              Nous conservons vos données personnelles :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li><strong>Données de compte</strong> : pendant la durée de votre compte et 3 ans après sa fermeture</li>
              <li><strong>Données transactionnelles</strong> : 10 ans (obligation légale comptable)</li>
              <li><strong>Données de navigation</strong> : 13 mois maximum</li>
              <li><strong>Données marketing</strong> : jusqu'à votre désinscription</li>
            </ul>
          </section>

          {/* Sécurité */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Sécurité des données
            </h2>
            <p className="text-gray-700 mb-3">
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Chiffrement SSL/TLS pour les transmissions</li>
              <li>Accès restreint aux données personnelles</li>
              <li>Sauvegardes régulières et sécurisées</li>
              <li>Surveillance et détection des intrusions</li>
              <li>Formation du personnel à la protection des données</li>
            </ul>
          </section>

          {/* Vos droits */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Vos droits
            </h2>
            <p className="text-gray-700 mb-4">
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit d'accès</h3>
                <p className="text-gray-700 text-sm">Vous pouvez demander l'accès à vos données personnelles.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit de rectification</h3>
                <p className="text-gray-700 text-sm">Vous pouvez corriger vos données inexactes ou incomplètes.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit à l'effacement</h3>
                <p className="text-gray-700 text-sm">Vous pouvez demander la suppression de vos données dans certains cas.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit à la portabilité</h3>
                <p className="text-gray-700 text-sm">Vous pouvez récupérer vos données dans un format structuré.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit d'opposition</h3>
                <p className="text-gray-700 text-sm">Vous pouvez vous opposer au traitement de vos données pour des raisons légitimes.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Droit à la limitation</h3>
                <p className="text-gray-700 text-sm">Vous pouvez demander la limitation du traitement de vos données.</p>
              </div>
            </div>
            <p className="text-gray-700 mt-4">
              Pour exercer ces droits, contactez-nous à :{' '}
              <a href="mailto:contact@joyce.fr" className="text-joyce-blue hover:text-joyce-orange underline">
                contact@joyce.fr
              </a>
            </p>
          </section>

          {/* Cookies */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Cookies et technologies similaires
            </h2>
            <p className="text-gray-700 mb-3">
              Notre site utilise des cookies pour :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Assurer le bon fonctionnement du site</li>
              <li>Mémoriser vos préférences</li>
              <li>Analyser le trafic et améliorer nos services</li>
              <li>Personnaliser votre expérience</li>
            </ul>
            <p className="text-gray-700 mt-4">
              Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
            </p>
          </section>

          {/* Modifications */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Modifications de la politique
            </h2>
            <p className="text-gray-700">
              Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec la date de mise à jour. Nous vous encourageons à consulter régulièrement cette page.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiEnvelope className="w-6 h-6 text-joyce-orange mr-2" />
              11. Contact
            </h2>
            <p className="text-gray-700 mb-4">
              Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, contactez-nous :
            </p>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Email :</strong>{' '}
                <a href="mailto:contact@joyce.fr" className="text-joyce-blue hover:text-joyce-orange underline">
                  contact@joyce.fr
                </a>
              </p>
              <p>
                <strong>Adresse :</strong> 123 Avenue des Garages, 75001 Paris
              </p>
            </div>
          </section>
        </div>

        {/* Bouton retour */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-flex items-center text-joyce-blue hover:text-joyce-orange font-semibold transition-colors duration-300"
          >
            ← Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
};

export default Confidentialite;
