import React, { useState, useEffect, useRef } from 'react';
import { 
  HiMagnifyingGlass,
  HiShoppingCart,
  HiStar,
  HiChevronDown,
  HiXMark,
  HiSparkles
} from 'react-icons/hi2';

const Boutique = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const categories = ['Tous', 'Moteur', 'Freinage', 'Éclairage', 'Pneus', 'Batterie', 'Filtres'];

  const produits = [
    {
      id: 1,
      nom: 'Kit de distribution',
      categorie: 'Moteur',
      prix: 89.99,
      prixOriginal: 120.00,
      image: '🔧',
      note: 4.5,
      avis: 128,
      stock: true,
      promo: true
    },
    {
      id: 2,
      nom: 'Plaquettes de frein avant',
      categorie: 'Freinage',
      prix: 45.99,
      prixOriginal: 65.00,
      image: '🛑',
      note: 4.8,
      avis: 256,
      stock: true,
      promo: true
    },
    {
      id: 3,
      nom: 'Phare LED avant',
      categorie: 'Éclairage',
      prix: 125.00,
      prixOriginal: null,
      image: '💡',
      note: 4.6,
      avis: 89,
      stock: true,
      promo: false
    },
    {
      id: 4,
      nom: 'Pneu 205/55 R16',
      categorie: 'Pneus',
      prix: 75.99,
      prixOriginal: 95.00,
      image: '⭕',
      note: 4.7,
      avis: 342,
      stock: true,
      promo: true
    },
    {
      id: 5,
      nom: 'Batterie 12V 70Ah',
      categorie: 'Batterie',
      prix: 95.00,
      prixOriginal: null,
      image: '🔋',
      note: 4.9,
      avis: 201,
      stock: true,
      promo: false
    },
    {
      id: 6,
      nom: 'Filtre à huile',
      categorie: 'Filtres',
      prix: 12.99,
      prixOriginal: 18.00,
      image: '🔍',
      note: 4.4,
      avis: 567,
      stock: true,
      promo: true
    },
    {
      id: 7,
      nom: 'Bougie d\'allumage',
      categorie: 'Moteur',
      prix: 8.99,
      prixOriginal: 15.00,
      image: '⚡',
      note: 4.5,
      avis: 423,
      stock: true,
      promo: true
    },
    {
      id: 8,
      nom: 'Disque de frein',
      categorie: 'Freinage',
      prix: 55.00,
      prixOriginal: null,
      image: '🛞',
      note: 4.8,
      avis: 189,
      stock: true,
      promo: false
    },
    {
      id: 9,
      nom: 'Ampoule H7',
      categorie: 'Éclairage',
      prix: 15.99,
      prixOriginal: 25.00,
      image: '💡',
      note: 4.3,
      avis: 312,
      stock: true,
      promo: true
    }
  ];

  useEffect(() => {
    const observers = Object.keys(sectionRefs.current).map((key) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [key]: true }));
          }
        },
        { threshold: 0.1 }
      );
    });

    Object.keys(sectionRefs.current).forEach((key, index) => {
      if (sectionRefs.current[key]) {
        observers[index].observe(sectionRefs.current[key]);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const filteredProduits = produits.filter(produit => {
    const matchCategory = selectedCategory === 'Tous' || produit.categorie === selectedCategory;
    const matchSearch = produit.nom.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const produitsAffiches = filteredProduits;

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-joyce-blue to-blue-700 py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in">
            Boutique Pièces Auto
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in-delay">
            Trouvez toutes les pièces détachées pour votre véhicule au meilleur prix
          </p>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white shadow-md sticky top-0 z-40 md:top-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Barre de recherche */}
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher une pièce..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-joyce-blue focus:border-joyce-blue outline-none"
              />
            </div>

            {/* Filtres par catégorie */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 md:flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-joyce-orange text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grille de produits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {produitsAffiches.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Aucun produit trouvé</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produitsAffiches.map((produit, index) => {
              const sectionKey = `produit-${produit.id}`;
              const reduction = produit.prixOriginal 
                ? Math.round(((produit.prixOriginal - produit.prix) / produit.prixOriginal) * 100)
                : 0;

              return (
                <div
                  key={produit.id}
                  ref={(el) => (sectionRefs.current[sectionKey] = el)}
                  className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform ${
                    isVisible[sectionKey]
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Badge promo */}
                  {produit.promo && (
                    <div className="absolute top-2 right-2 bg-joyce-orange text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                      -{reduction}%
                    </div>
                  )}

                  {/* Image produit */}
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-48 flex items-center justify-center relative overflow-hidden group">
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                      {produit.image}
                    </div>
                    {!produit.stock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                          Rupture de stock
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Contenu */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                      {produit.nom}
                    </h3>
                    
                    {/* Note et avis */}
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <HiStar
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(produit.note)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {produit.note} ({produit.avis})
                      </span>
                    </div>

                    {/* Prix */}
                    <div className="mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-joyce-blue">
                          {produit.prix.toFixed(2)} €
                        </span>
                        {produit.prixOriginal && (
                          <span className="text-sm text-gray-400 line-through">
                            {produit.prixOriginal.toFixed(2)} €
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bouton ajouter au panier */}
                    <button
                      disabled={!produit.stock}
                      className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                        produit.stock
                          ? 'bg-joyce-orange hover:bg-orange-600 text-white transform hover:scale-105'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <HiShoppingCart className="w-5 h-5" />
                      <span>{produit.stock ? 'Ajouter au panier' : 'Indisponible'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Section info */}
      <div className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-joyce-orange/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <HiSparkles className="w-8 h-8 text-joyce-orange" />
              </div>
              <h3 className="font-bold text-lg mb-2">Qualité garantie</h3>
              <p className="text-gray-600 text-sm">Pièces d'origine et compatibles certifiées</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-joyce-blue/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <HiSparkles className="w-8 h-8 text-joyce-blue" />
              </div>
              <h3 className="font-bold text-lg mb-2">Livraison rapide</h3>
              <p className="text-gray-600 text-sm">Expédition sous 24-48h partout</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <HiSparkles className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Paiement sécurisé</h3>
              <p className="text-gray-600 text-sm">Transactions 100% sécurisées</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Boutique;
