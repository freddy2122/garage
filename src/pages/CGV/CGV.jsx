import React from 'react';
import { HiDocumentText, HiShieldCheck, HiCurrencyDollar, HiCheckCircle } from 'react-icons/hi2';

const CGV = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <HiDocumentText className="w-8 h-8 text-joyce-blue" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Conditions Générales de Vente
            </h1>
          </div>
          <p className="text-gray-600">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Contenu */}
        <div className="space-y-8">
          {/* Article 1 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Objet et champ d'application
            </h2>
            <p className="text-gray-700 mb-3">
              Les présentes Conditions Générales de Vente (CGV) régissent l'utilisation de la plateforme JOYCE, service de mise en relation entre clients et garagistes, ainsi que la vente de pièces automobiles.
            </p>
            <p className="text-gray-700">
              En utilisant notre plateforme, vous acceptez sans réserve les présentes CGV. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
            </p>
          </section>

          {/* Article 2 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiShieldCheck className="w-6 h-6 text-joyce-orange mr-2" />
              2. Services proposés
            </h2>
            <div className="space-y-3 text-gray-700">
              <p className="font-semibold mb-2">JOYCE propose deux types de services :</p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Service de mise en relation :</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Mise en contact entre clients et garagistes professionnels</li>
                    <li>Géolocalisation pour trouver les garagistes proches</li>
                    <li>Gestion des demandes de service et devis</li>
                    <li>Système d'avis et de notation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Vente de pièces automobiles :</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Vente en ligne de pièces détachées</li>
                    <li>Livraison à domicile ou en point relais</li>
                    <li>Garantie sur les pièces vendues</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Article 3 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Inscription et compte utilisateur
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                Pour utiliser nos services, vous devez créer un compte en fournissant des informations exactes et à jour.
              </p>
              <p>
                Vous êtes responsable de la confidentialité de vos identifiants et de toutes les activités effectuées sous votre compte.
              </p>
              <p>
                JOYCE se réserve le droit de suspendre ou supprimer tout compte en cas de non-respect des présentes CGV.
              </p>
            </div>
          </section>

          {/* Article 4 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <HiCurrencyDollar className="w-6 h-6 text-joyce-orange mr-2" />
              4. Tarifs et paiement
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Service de mise en relation :</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>L'utilisation de la plateforme est gratuite pour les clients</li>
                  <li>Les tarifs des services sont fixés librement par chaque garagiste</li>
                  <li>Un devis gratuit est toujours fourni avant toute intervention</li>
                  <li>Le paiement s'effectue directement entre le client et le garagiste</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Vente de pièces :</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Les prix sont indiqués en euros TTC</li>
                  <li>Les prix peuvent être modifiés à tout moment, sauf pour les commandes en cours</li>
                  <li>Le paiement s'effectue en ligne par carte bancaire ou autre moyen de paiement sécurisé</li>
                  <li>La commande n'est validée qu'après confirmation du paiement</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Article 5 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Commande et livraison
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                Pour les pièces automobiles, la commande est confirmée par email. Les délais de livraison sont indiqués lors de la commande et varient selon le produit et la destination.
              </p>
              <p>
                En cas de retard de livraison, vous serez informé dans les plus brefs délais. Si le retard excède 30 jours, vous pouvez annuler la commande et être intégralement remboursé.
              </p>
            </div>
          </section>

          {/* Article 6 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Droit de rétractation
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                Conformément à la législation en vigueur, vous disposez d'un délai de 14 jours calendaires à compter de la réception de votre commande pour exercer votre droit de rétractation, sans avoir à justifier de motifs ni à payer de pénalité.
              </p>
              <p>
                <strong>Attention :</strong> Le droit de rétractation ne s'applique pas aux services de dépannage ou de réparation déjà effectués, ni aux pièces sur mesure ou personnalisées.
              </p>
            </div>
          </section>

          {/* Article 7 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Garanties et responsabilité
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Service de mise en relation :</h3>
                <p>
                  JOYCE agit en tant que simple intermédiaire. La responsabilité de JOYCE ne saurait être engagée concernant :
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>La qualité des services fournis par les garagistes</li>
                  <li>Les dommages résultant de l'intervention d'un garagiste</li>
                  <li>Les litiges entre clients et garagistes</li>
                </ul>
                <p className="mt-3">
                  Les relations contractuelles sont établies directement entre le client et le garagiste.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Vente de pièces :</h3>
                <p>
                  Les pièces vendues bénéficient de la garantie légale de conformité et de la garantie des vices cachés. La garantie est précisée sur chaque fiche produit.
                </p>
              </div>
            </div>
          </section>

          {/* Article 8 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Propriété intellectuelle
            </h2>
            <p className="text-gray-700">
              L'ensemble des éléments du site JOYCE (textes, images, logos, design, etc.) sont la propriété exclusive de JOYCE et sont protégés par les lois sur la propriété intellectuelle. Toute reproduction non autorisée est interdite.
            </p>
          </section>

          {/* Article 9 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Protection des données personnelles
            </h2>
            <p className="text-gray-700 mb-3">
              Le traitement de vos données personnelles est effectué conformément à notre{' '}
              <a href="/confidentialite" className="text-joyce-blue hover:text-joyce-orange underline">
                Politique de Confidentialité
              </a>.
            </p>
            <p className="text-gray-700">
              Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données vous concernant.
            </p>
          </section>

          {/* Article 10 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Réclamations et médiation
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                Pour toute réclamation, vous pouvez nous contacter à :{' '}
                <a href="mailto:contact@joyce.fr" className="text-joyce-blue hover:text-joyce-orange underline">
                  contact@joyce.fr
                </a>
              </p>
              <p>
                Conformément aux articles L.611-1 et R.612-1 et suivants du Code de la consommation, si vous êtes un consommateur, vous avez le droit de recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable du litige qui nous oppose.
              </p>
            </div>
          </section>

          {/* Article 11 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              11. Modification des CGV
            </h2>
            <p className="text-gray-700">
              JOYCE se réserve le droit de modifier les présentes CGV à tout moment. Les modifications sont applicables dès leur publication sur le site. Il est recommandé de consulter régulièrement cette page.
            </p>
          </section>

          {/* Article 12 */}
          <section className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              12. Droit applicable et juridiction
            </h2>
            <p className="text-gray-700 mb-3">
              Les présentes CGV sont régies par le droit français.
            </p>
            <p className="text-gray-700">
              En cas de litige et à défaut d'accord amiable, le litige sera porté devant les tribunaux français conformément aux règles de compétence en vigueur.
            </p>
          </section>

          {/* Acceptation */}
          <section className="bg-gradient-to-r from-joyce-blue to-blue-700 rounded-xl shadow-lg p-6 md:p-8 text-white">
            <div className="flex items-start space-x-3">
              <HiCheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Acceptation des CGV</h3>
                <p>
                  En utilisant la plateforme JOYCE, vous reconnaissez avoir lu, compris et accepté les présentes Conditions Générales de Vente.
                </p>
              </div>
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

export default CGV;
