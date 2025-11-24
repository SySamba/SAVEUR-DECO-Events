import React, { useState, useEffect, useCallback } from 'react';

const Gallery = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const [filter, setFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Toutes les vraies photos et vidéos des événements
  const galleryItems = [
    // Mariage Fatou & Bintou
    { id: 1, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0015.jpg', title: 'Mariage de Fatou & Bintou', description: 'Moments précieux de la cérémonie' },
    { id: 2, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0017.jpg', title: 'Mariage de Fatou & Bintou', description: 'Décoration florale élégante' },
    { id: 3, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0018.jpg', title: 'Mariage de Fatou & Bintou', description: 'Buffet raffiné' },
    { id: 4, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0019.jpg', title: 'Mariage de Fatou & Bintou', description: 'Ambiance festive' },
    { id: 5, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0022.jpg', title: 'Mariage de Fatou & Bintou', description: 'Présentation soignée' },
    { id: 6, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0024(1).jpg', title: 'Mariage de Fatou & Bintou', description: 'Service professionnel' },
    { id: 7, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0025.jpg', title: 'Mariage de Fatou & Bintou', description: 'Détails de décoration' },
    { id: 8, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0028.jpg', title: 'Mariage de Fatou & Bintou', description: 'Moments de joie' },
    { id: 9, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0034.jpg', title: 'Mariage de Fatou & Bintou', description: 'Cuisine délicieuse' },
    { id: 10, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0036.jpg', title: 'Mariage de Fatou & Bintou', description: 'Convivialité' },
    { id: 11, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0037.jpg', title: 'Mariage de Fatou & Bintou', description: 'Sourires et bonheur' },
    { id: 12, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0039.jpg', title: 'Mariage de Fatou & Bintou', description: 'Célébration mémorable' },
    { id: 13, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0049.jpg', title: 'Mariage de Fatou & Bintou', description: 'Élégance et raffinement' },
    { id: 14, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/IMG-20251026-WA0052.jpg', title: 'Mariage de Fatou & Bintou', description: 'Finition parfaite' },
    { id: 15, category: 'mariage', type: 'image', src: '/gallery/mariage-fatou-bintou/SFA09159.jpg', title: 'Mariage de Fatou & Bintou', description: 'Photo professionnelle' },
    { id: 16, category: 'mariage', type: 'video', src: '/gallery/mariage-fatou-bintou/VID-20251019-WA0009.mp4', title: 'Mariage de Fatou & Bintou', description: 'Vidéo de la cérémonie' },
    { id: 17, category: 'mariage', type: 'video', src: '/gallery/mariage-fatou-bintou/VID-20251019-WA0011.mp4', title: 'Mariage de Fatou & Bintou', description: 'Moments en mouvement' },
    { id: 18, category: 'mariage', type: 'video', src: '/gallery/mariage-fatou-bintou/VID-20251019-WA0018.mp4', title: 'Mariage de Fatou & Bintou', description: 'Ambiance festive' },
    { id: 19, category: 'mariage', type: 'video', src: '/gallery/mariage-fatou-bintou/VID-20251019-WA0020.mp4', title: 'Mariage de Fatou & Bintou', description: 'Célébration en direct' },
    
    // Mariage Medoune & Diarra
    { id: 20, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0007.jpg', title: 'Mariage de Medoune & Diarra', description: 'Cérémonie traditionnelle' },
    { id: 21, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0021.jpg', title: 'Mariage de Medoune & Diarra', description: 'Décoration authentique' },
    { id: 22, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0023.jpg', title: 'Mariage de Medoune & Diarra', description: 'Buffet généreux' },
    { id: 23, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0041.jpg', title: 'Mariage de Medoune & Diarra', description: 'Service impeccable' },
    { id: 24, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0045.jpg', title: 'Mariage de Medoune & Diarra', description: 'Présentation soignée' },
    { id: 25, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0047.jpg', title: 'Mariage de Medoune & Diarra', description: 'Moments de partage' },
    { id: 26, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0054.jpg', title: 'Mariage de Medoune & Diarra', description: 'Cuisine savoureuse' },
    { id: 27, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0055.jpg', title: 'Mariage de Medoune & Diarra', description: 'Détails raffinés' },
    { id: 28, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0069.jpg', title: 'Mariage de Medoune & Diarra', description: 'Ambiance chaleureuse' },
    { id: 29, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0070.jpg', title: 'Mariage de Medoune & Diarra', description: 'Convivialité assurée' },
    { id: 30, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0078.jpg', title: 'Mariage de Medoune & Diarra', description: 'Finition parfaite' },
    { id: 31, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0079.jpg', title: 'Mariage de Medoune & Diarra', description: 'Élégance traditionnelle' },
    { id: 32, category: 'mariage', type: 'image', src: '/gallery/mariage-medoune-diarra/IMG-20250830-WA0091.jpg', title: 'Mariage de Medoune & Diarra', description: 'Réussite totale' },
    
    // Tabaski
    { id: 33, category: 'tabaski', type: 'video', src: '/gallery/tabaski/VID-20250607-WA0010.mp4', title: 'Célébration Tabaski', description: 'Préparation traditionnelle' },
    { id: 34, category: 'tabaski', type: 'video', src: '/gallery/tabaski/VID-20250607-WA0011.mp4', title: 'Célébration Tabaski', description: 'Ambiance festive' },
    { id: 35, category: 'tabaski', type: 'video', src: '/gallery/tabaski/VID-20250607-WA0013.mp4', title: 'Célébration Tabaski', description: 'Partage et convivialité' }
  ];

  const categories = [
    { id: 'all', name: 'Tous', icon: 'fas fa-th' },
    { id: 'mariage', name: 'Mariages', icon: 'fas fa-heart' },
    { id: 'tabaski', name: 'Tabaski', icon: 'fas fa-star-and-crescent' }
  ];

  const filteredItems = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);

  // Navigation dans la galerie
  const navigateGallery = useCallback((direction) => {
    const maxIndex = filteredItems.length - 1;
    let newIndex;
    
    if (direction === 'next') {
      newIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    } else {
      newIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    }
    
    setCurrentIndex(newIndex);
    setSelectedItem(filteredItems[newIndex]);
  }, [currentIndex, filteredItems]);

  // Gestion des événements clavier pour la navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedItem) return;
      
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowLeft') {
        navigateGallery('prev');
      } else if (e.key === 'ArrowRight') {
        navigateGallery('next');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, navigateGallery]);

  // Ouvrir la galerie modale
  const openGallery = (item) => {
    const index = filteredItems.findIndex(i => i.id === item.id);
    setCurrentIndex(index);
    setSelectedItem(item);
  };

  const PageHeader = () => (
    <section className="relative py-32 text-white overflow-hidden">
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')`
        }}
      />
      
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">
            Nos Réalisations
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Découvrez nos plus beaux événements et laissez-vous inspirer
          </p>
        </div>
      </div>
    </section>
  );

  return (
    <div className="pt-20">
      <PageHeader />
      
      {/* Filter Buttons */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  filter === category.id
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-600'
                }`}
              >
                <i className={`${category.icon} mr-2`}></i>
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg card-hover cursor-pointer"
                onClick={() => openGallery(item)}
              >
                {item.type === 'video' ? (
                  <div className="relative">
                    <video
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                      preload="metadata"
                      muted
                    >
                      <source src={item.src} type="video/mp4" />
                      Votre navigateur ne supporte pas la vidéo.
                    </video>
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                      <i className="fas fa-play mr-1"></i>
                      Vidéo
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <i className="fas fa-play text-white text-xl ml-1"></i>
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-playfair text-lg font-bold mb-1">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <i className="fas fa-expand text-white"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Gallery */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          {/* Bouton fermer */}
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-4 right-4 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <i className="fas fa-times text-xl"></i>
          </button>

          {/* Navigation précédente */}
          <button
            onClick={() => navigateGallery('prev')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <i className="fas fa-chevron-left text-xl"></i>
          </button>

          {/* Navigation suivante */}
          <button
            onClick={() => navigateGallery('next')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <i className="fas fa-chevron-right text-xl"></i>
          </button>

          {/* Contenu principal */}
          <div className="max-w-6xl max-h-full w-full flex flex-col items-center">
            {selectedItem.type === 'video' ? (
              <video
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
                controls
                autoPlay
                preload="metadata"
              >
                <source src={selectedItem.src} type="video/mp4" />
                Votre navigateur ne supporte pas la vidéo.
              </video>
            ) : (
              <img
                src={selectedItem.src}
                alt={selectedItem.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            )}
            
            {/* Informations */}
            <div className="mt-6 text-center text-white max-w-2xl">
              <h3 className="font-playfair text-2xl font-bold mb-2">{selectedItem.title}</h3>
              <p className="text-gray-300 text-lg">{selectedItem.description}</p>
              <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-400">
                <span>{currentIndex + 1} / {filteredItems.length}</span>
                <span>•</span>
                <span className="capitalize">{selectedItem.category}</span>
                <span>•</span>
                <span className="flex items-center">
                  <i className={`${selectedItem.type === 'video' ? 'fas fa-play' : 'fas fa-image'} mr-1`}></i>
                  {selectedItem.type === 'video' ? 'Vidéo' : 'Image'}
                </span>
              </div>
            </div>

            {/* Miniatures de navigation */}
            <div className="mt-6 flex space-x-2 overflow-x-auto max-w-full pb-2">
              {filteredItems.slice(Math.max(0, currentIndex - 2), currentIndex + 3).map((item, index) => {
                const actualIndex = Math.max(0, currentIndex - 2) + index;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentIndex(actualIndex);
                      setSelectedItem(item);
                    }}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      actualIndex === currentIndex 
                        ? 'border-primary-500 opacity-100' 
                        : 'border-white/30 opacity-60 hover:opacity-80'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <div className="relative w-full h-full">
                        <video className="w-full h-full object-cover" preload="metadata" muted>
                          <source src={item.src} type="video/mp4" />
                        </video>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <i className="fas fa-play text-white text-xs"></i>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instructions */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/60 text-sm text-center">
            <p>Utilisez les flèches ← → pour naviguer • Échap pour fermer</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
