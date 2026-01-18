import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiEnvelope,
  HiGlobeAlt,
  HiShieldCheck,
  HiDocumentText,
  HiQuestionMarkCircle,
  HiPhoneArrowUpRight,
  HiMapPin as HiLocation,
  HiClock
} from 'react-icons/hi2';

const Footer = () => {
  const quickLinks = [
    { name: 'Accueil', link: '/' },
    { name: 'Services', link: '/services' },
    { name: 'Garages', link: '/recherche-garages' },
    { name: 'Boutique', link: '/boutique' },
    { name: 'Garages Premium', link: '/garages-premium' },
    { name: 'Devenir partenaire', link: '/abonnement' }
  ];

  const legalLinks = [
    { name: 'Mentions légales', link: '/mentions-legales', icon: HiDocumentText },
    { name: 'Politique de confidentialité', link: '/confidentialite', icon: HiShieldCheck },
    { name: 'CGV', link: '/cgv', icon: HiDocumentText },
    { name: 'FAQ', link: '/faq', icon: HiQuestionMarkCircle }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      {/* Contenu principal du footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* À propos / Logo */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-joyce-orange to-orange-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">
                J
              </div>
              <span className="text-white text-2xl font-bold">JOYCE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Plateforme de mise en relation entre clients et garagistes. Trouvez rapidement un professionnel près de chez vous grâce à la géolocalisation.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <HiGlobeAlt className="w-5 h-5 text-joyce-orange" />
              <span>Réseau de garagistes certifiés</span>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Liens rapides</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    className="text-gray-400 hover:text-joyce-orange transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-joyce-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
            </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations légales */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Informations</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <li key={index}>
                    <Link
                      to={link.link}
                      className="text-gray-400 hover:text-joyce-orange transition-colors duration-300 text-sm flex items-center group"
                    >
                      <IconComponent className="w-4 h-4 mr-3 text-joyce-orange opacity-60 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <HiPhoneArrowUpRight className="w-5 h-5 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">Assistance 24/7</p>
                  <a href="tel:+33123456789" className="text-white hover:text-joyce-orange transition-colors duration-300 text-sm font-medium">
                    01 23 45 67 89
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <HiEnvelope className="w-5 h-5 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href="mailto:contact@joyce.fr" className="text-white hover:text-joyce-orange transition-colors duration-300 text-sm font-medium">
                    contact@joyce.fr
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <HiLocation className="w-5 h-5 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">Adresse</p>
                  <p className="text-white text-sm">
                    Plateforme en ligne<br />
                    Service disponible partout
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <HiClock className="w-5 h-5 text-joyce-orange mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">Horaires</p>
                  <p className="text-white text-sm">
                    Lun - Dim: 24h/24
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} <span className="text-white font-semibold">JOYCE</span>. Tous droits réservés.
              </p>
            </div>

            {/* Liens légaux */}
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 text-sm">
              <Link
                to="/mentions-legales"
                className="text-gray-400 hover:text-joyce-orange transition-colors duration-300"
              >
                Mentions légales
              </Link>
              <span className="text-gray-700">•</span>
              <Link
                to="/confidentialite"
                className="text-gray-400 hover:text-joyce-orange transition-colors duration-300"
              >
                Confidentialité
              </Link>
              <span className="text-gray-700">•</span>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-joyce-orange transition-colors duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
