import React, { useState } from 'react';
import { 
  HiQuestionMarkCircle,
  HiChevronDown,
  HiMagnifyingGlass
} from 'react-icons/hi2';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      id: 1,
      question: 'Comment fonctionne la mise en relation avec un garagiste ?',
      answer: 'Notre plateforme vous permet de rechercher des garagistes proches de votre localisation grâce à la géolocalisation. Une fois que vous avez sélectionné un garagiste, vous pouvez le contacter directement via la plateforme pour demander une intervention ou un devis.',
      category: 'Général'
    },
    {
      id: 2,
      question: 'Comment puis-je m\'inscrire en tant que garagiste ?',
      answer: 'Pour devenir garagiste partenaire, cliquez sur "Devenir garagiste partenaire" dans le menu ou sur la page d\'accueil. Remplissez le formulaire d\'inscription avec vos informations professionnelles (SIRET, coordonnées, services proposés). Notre équipe validera votre demande sous 48h.',
      category: 'Garagistes'
    },
    {
      id: 3,
      question: 'Les garagistes sont-ils certifiés et vérifiés ?',
      answer: 'Oui, tous nos garagistes partenaires sont vérifiés. Nous vérifions leurs certifications professionnelles, leur SIRET, et leurs avis clients avant de les accepter sur la plateforme. Seuls les garages premium répondent à nos critères de qualité.',
      category: 'Général'
    },
    {
      id: 4,
      question: 'Comment fonctionne la géolocalisation ?',
      answer: 'Lorsque vous recherchez un service, notre système utilise votre localisation (avec votre autorisation) pour trouver les garagistes les plus proches de vous. Vous pouvez également saisir manuellement votre adresse ou votre ville pour affiner la recherche.',
      category: 'Recherche'
    },
    {
      id: 5,
      question: 'Puis-je acheter des pièces automobiles sur la plateforme ?',
      answer: 'Oui, notre boutique en ligne propose une large gamme de pièces automobiles. Vous pouvez rechercher par catégorie, filtrer par prix, et commander directement. La livraison est rapide et sécurisée.',
      category: 'Boutique'
    },
    {
      id: 6,
      question: 'Comment sont calculés les prix des services ?',
      answer: 'Les prix sont fixés directement par les garagistes partenaires. Chaque garage peut proposer ses propres tarifs. Vous recevrez toujours un devis gratuit avant toute intervention. Les prix sont transparents et affichés clairement sur la plateforme.',
      category: 'Tarifs'
    },
    {
      id: 7,
      question: 'Que faire en cas de problème avec un garagiste ?',
      answer: 'En cas de problème, contactez immédiatement notre service client via la page Contact ou par téléphone. Nous intervenons rapidement pour résoudre le litige et nous nous réservons le droit de retirer un garagiste de notre réseau en cas de manquement grave.',
      category: 'Problèmes'
    },
    {
      id: 8,
      question: 'Les garagistes sont-ils disponibles 24h/24 ?',
      answer: 'Certains de nos garagistes partenaires proposent un service 24h/24, notamment pour les dépannages d\'urgence. Vous pouvez filtrer les garages par disponibilité sur la plateforme. Les horaires de chaque garage sont indiqués sur leur profil.',
      category: 'Disponibilité'
    },
    {
      id: 9,
      question: 'Comment puis-je laisser un avis sur un garagiste ?',
      answer: 'Après avoir utilisé les services d\'un garagiste via notre plateforme, vous recevrez un email vous invitant à laisser un avis. Vous pouvez également accéder à la section "Mes commandes" dans votre compte pour noter un service.',
      category: 'Avis'
    },
    {
      id: 10,
      question: 'Y a-t-il des frais pour utiliser la plateforme ?',
      answer: 'L\'utilisation de la plateforme est gratuite pour les clients. Vous ne payez que les services directement aux garagistes. Les garagistes partenaires paient une commission sur chaque mise en relation réussie.',
      category: 'Tarifs'
    },
    {
      id: 11,
      question: 'Puis-je annuler une demande de service ?',
      answer: 'Oui, vous pouvez annuler une demande de service tant que le garagiste n\'a pas commencé l\'intervention. Connectez-vous à votre compte, allez dans "Mes demandes" et cliquez sur "Annuler". En cas d\'annulation tardive, des frais peuvent s\'appliquer selon les conditions du garagiste.',
      category: 'Commandes'
    },
    {
      id: 12,
      question: 'Comment puis-je modifier mes informations personnelles ?',
      answer: 'Connectez-vous à votre compte, allez dans "Mon profil" et modifiez les informations souhaitées. N\'oubliez pas de sauvegarder vos modifications. Pour les garagistes, certaines informations nécessitent une validation de notre part.',
      category: 'Compte'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <HiQuestionMarkCircle className="w-10 h-10 md:w-12 md:h-12 text-joyce-orange" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Questions Fréquentes
            </h1>
          </div>
          <div className="w-24 h-1 bg-joyce-orange mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="mb-8">
          <div className="relative">
            <HiMagnifyingGlass className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none text-lg"
            />
          </div>
        </div>

        {/* Liste des FAQ */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl">
              <p className="text-gray-600 text-lg">Aucune question trouvée</p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;
              
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
                  >
                    <div className="flex-1 pr-4">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="bg-joyce-orange/10 text-joyce-orange px-2 py-1 rounded text-xs font-semibold">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-joyce-orange transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    <HiChevronDown
                      className={`w-6 h-6 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'transform rotate-180 text-joyce-orange' : ''
                      }`}
                    />
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-5 pt-0 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Section contact si pas de réponse */}
        <div className="mt-12 bg-gradient-to-r from-joyce-blue to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Vous ne trouvez pas la réponse ?
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            Notre équipe est là pour vous aider. Contactez-nous directement.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 space-x-2"
          >
            <span>Nous contacter</span>
            <HiChevronDown className="w-5 h-5 rotate-[-90deg]" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
