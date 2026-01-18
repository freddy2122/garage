import React from 'react';
import { HiDocumentText, HiShieldCheck, HiEnvelope, HiMapPin } from 'react-icons/hi2';

const MentionsLegales = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <HiDocumentText className="w-8 h-8 text-joyce-blue" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Mentions Légales
            </h1>
          </div>
          <p className="text-gray-600">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Contenu */}
        <div className="space-y-8">
          {/* Éditeur du site */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiShieldCheck className="w-6 h-6 text-joyce-orange mr-2" />
              1. Éditeur du site
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Raison sociale :</strong> JOYCE
              </p>
              <p>
                <strong>Forme juridique :</strong> Société par Actions Simplifiée (SAS)
              </p>
              <p>
                <strong>Siège social :</strong> 123 Avenue des Garages, 75001 Paris
              </p>
              <p>
                <strong>SIRET :</strong> 123 456 789 00012
              </p>
              <p>
                <strong>RCS :</strong> Paris B 123 456 789
              </p>
              <p>
                <strong>Capital social :</strong> 50 000 €
              </p>
            </div>
          </section>

          {/* Directeur de publication */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Directeur de publication
            </h2>
            <p className="text-gray-700">
              Le directeur de la publication est le représentant légal de la société JOYCE.
            </p>
          </section>

          {/* Hébergement */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Hébergement
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Hébergeur :</strong> [Nom de l'hébergeur]
              </p>
              <p>
                <strong>Adresse :</strong> [Adresse de l'hébergeur]
              </p>
              <p>
                <strong>Téléphone :</strong> [Numéro de téléphone]
              </p>
            </div>
          </section>

          {/* Objet du site */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Objet du site
            </h2>
            <p className="text-gray-700 mb-3">
              JOYCE est une plateforme de mise en relation entre :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Les clients recherchant des services de dépannage automobile</li>
              <li>Les garagistes professionnels proposant leurs services</li>
            </ul>
            <p className="text-gray-700 mt-4">
              La plateforme permet également la vente de pièces automobiles en ligne.
            </p>
          </section>

          {/* Propriété intellectuelle */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Propriété intellectuelle
            </h2>
            <p className="text-gray-700 mb-3">
              L'ensemble des éléments du site JOYCE (textes, images, logos, icônes, vidéos, etc.) sont la propriété exclusive de JOYCE, sauf mention contraire.
            </p>
            <p className="text-gray-700">
              Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable de JOYCE.
            </p>
          </section>

          {/* Protection des données */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Protection des données personnelles
            </h2>
            <p className="text-gray-700 mb-3">
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant.
            </p>
            <p className="text-gray-700">
              Pour exercer ces droits, vous pouvez nous contacter à l'adresse suivante :{' '}
              <a href="mailto:contact@joyce.fr" className="text-joyce-blue hover:text-joyce-orange underline">
                contact@joyce.fr
              </a>
            </p>
            <p className="text-gray-700 mt-3">
              Pour plus d'informations, consultez notre{' '}
              <a href="/confidentialite" className="text-joyce-blue hover:text-joyce-orange underline">
                Politique de Confidentialité
              </a>.
            </p>
          </section>

          {/* Responsabilité */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Limitation de responsabilité
            </h2>
            <p className="text-gray-700 mb-3">
              JOYCE agit en tant que plateforme de mise en relation. La responsabilité de JOYCE ne saurait être engagée en cas de :
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Dommages directs ou indirects résultant de l'utilisation du site</li>
              <li>Difficultés rencontrées lors de la mise en relation avec un garagiste</li>
              <li>Qualité des services fournis par les garagistes partenaires</li>
              <li>Interruptions ou dysfonctionnements du site</li>
            </ul>
            <p className="text-gray-700 mt-4">
              Les relations contractuelles sont établies directement entre le client et le garagiste. JOYCE n'intervient pas dans l'exécution des prestations.
            </p>
          </section>

          {/* Cookies */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Cookies
            </h2>
            <p className="text-gray-700 mb-3">
              Le site JOYCE utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic.
            </p>
            <p className="text-gray-700">
              En continuant à naviguer sur le site, vous acceptez l'utilisation de cookies conformément à notre politique de cookies.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiEnvelope className="w-6 h-6 text-joyce-orange mr-2" />
              9. Contact
            </h2>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start">
                <HiEnvelope className="w-5 h-5 text-joyce-blue mr-2 mt-1 flex-shrink-0" />
                <a href="mailto:contact@joyce.fr" className="text-joyce-blue hover:text-joyce-orange underline">
                  contact@joyce.fr
                </a>
              </p>
              <p className="flex items-start">
                <HiMapPin className="w-5 h-5 text-joyce-blue mr-2 mt-1 flex-shrink-0" />
                <span>123 Avenue des Garages<br />75001 Paris</span>
              </p>
            </div>
          </section>

          {/* Droit applicable */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Droit applicable et juridiction compétente
            </h2>
            <p className="text-gray-700 mb-3">
              Les présentes mentions légales sont régies par le droit français.
            </p>
            <p className="text-gray-700">
              En cas de litige, et à défaut d'accord amiable, le litige sera porté devant les tribunaux français conformément aux règles de compétence en vigueur.
            </p>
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

export default MentionsLegales;
