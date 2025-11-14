import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const aboutInView = true;
  const servicesInView = true;
  const galleryInView = true;

  // Hero Section Component
  const HeroSection = () => (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.7)' }}
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          {/* Fallback pour les navigateurs qui ne supportent pas la vidéo */}
          <img src="/images/hero-fallback.jpg" alt="SAVEUR & DECO Events" className="w-full h-full object-cover" />
        </video>
        {/* Overlay gradient plus subtil pour laisser voir la vidéo */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-shadow">
            Transformez vos événements en{' '}
            <span className="text-primary-400">souvenirs inoubliables</span>
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-shadow-sm max-w-3xl mx-auto">
            Traiteur et décoration événementielle dans le Nord Pas de Calais. 
            L'alliance parfaite entre saveur et élégance pour tous vos événements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/quote" className="btn-primary text-lg px-8 py-4">
              <i className="fas fa-calculator mr-3"></i>
              Demander un devis gratuit
            </Link>
            <Link to="/gallery" className="btn-secondary text-lg px-8 py-4">
              <i className="fas fa-images mr-3"></i>
              Voir nos réalisations
            </Link>
          </div>

          {/* Stats élégantes */}
          
        </div>
      </div>
    </section>
  );

  // About Section Component
  const AboutSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 delay-200 ${
            aboutInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <img
              src="/images/about-image.jpg"
              alt="Notre équipe SAVEUR & DECO Events"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
          
          <div className={`transition-all duration-1000 delay-400 ${
            aboutInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <h2 className="section-title text-left">À Propos de SAVEUR & DECO Events</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Basée dans le Nord Pas de Calais, SAVEUR & DECO Events est votre partenaire de confiance 
              pour tous vos événements. Nous transformons vos moments précieux en souvenirs inoubliables.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Notre mission : allier goût, élégance et convivialité dans chaque détail de vos événements.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { number: '200+', label: 'Événements Réalisés' },
                { number: '100%', label: 'Satisfaction Client' }
              ].map((stat, index) => (
                <div key={index} className="text-center p-6 bg-secondary-100 rounded-xl">
                  <div className="font-playfair text-3xl font-bold text-primary-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <Link to="/about" className="btn-primary">
              <i className="fas fa-arrow-right mr-2"></i>
              En savoir plus sur nous
            </Link>
          </div>
        </div>
      </div>
    </section>
  );

  // Services Section Component
  const ServicesSection = () => {
    const services = [
      {
        title: 'Buffets Raffinés',
        description: 'Des buffets variés et élégants, préparés avec des produits de qualité pour ravir vos invités.',
        image: '/images/buffet.jpg',
        icon: 'fas fa-utensils'
      },
      {
        title: 'Cocktails Élégants',
        description: 'Des cocktails festifs et raffinés pour accompagner vos événements avec style et originalité.',
        image: '/images/cocktail.jpg',
        icon: 'fas fa-cocktail'
      },
      {
        title: 'Mignardises & Desserts',
        description: 'Entrées, plats et desserts préparés avec soin pour une expérience gustative mémorable.',
        image: '/images/desserts.jpg',
        icon: 'fas fa-birthday-cake'
      }
    ];

    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="section-title">Nos Services</h2>
            <p className="section-subtitle">
              Une expérience gustative et visuelle unique, où chaque détail compte
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg card-hover transition-all duration-1000 delay-${index * 200} ${
                  servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white">
                    <i className={service.icon}></i>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold mb-3 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary text-lg">
              <i className="fas fa-arrow-right mr-2"></i>
              Découvrir tous nos services
            </Link>
          </div>
        </div>
      </section>
    );
  };

  // Gallery Preview Section
  const GallerySection = () => {
    const galleryItems = [
      {
        image: '/images/gallery-1.jpg',
        title: 'Mariage de Fatou & Bintou',
        description: 'Décoration florale et buffet raffiné'
      },
      {
        image: '/images/gallery-2.jpg',
        title: 'Mariage de Medoune & Diarra',
        description: 'Ambiance chaleureuse et conviviale'
      },
      {
        image: '/images/gallery-3.jpg',
        title: 'Buffet Gastronomique',
        description: 'Présentation soignée et saveurs authentiques'
      }
    ];

    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            galleryInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="section-title">Nos Réalisations</h2>
            <p className="section-subtitle">
              Découvrez quelques-uns de nos plus beaux événements
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl shadow-lg card-hover transition-all duration-1000 delay-${index * 200} ${
                  galleryInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-playfair text-lg font-bold mb-1">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/gallery" className="btn-primary text-lg">
              <i className="fas fa-images mr-2"></i>
              Voir toutes nos réalisations
            </Link>
          </div>
        </div>
      </section>
    );
  };

  // Contact Section Component
  const ContactSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title text-left">Contactez-nous</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Prêt à organiser votre événement ? Nous sommes là pour vous accompagner dans la réalisation 
              de vos projets les plus ambitieux.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                { icon: 'fas fa-phone', text: '+33 6 52 06 50 25', subtext: 'Réponse sous 24h' },
                { icon: 'fas fa-envelope', text: 'saveurdecoevents@gmail.com', subtext: '' },
                { icon: 'fas fa-map-marker-alt', text: 'Nord Pas de Calais', subtext: 'Lens, Lille, Valenciennes, Amiens, Île de France' }
              ].map((contact, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white">
                    <i className={contact.icon}></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{contact.text}</div>
                    {contact.subtext && <div className="text-sm text-gray-600">{contact.subtext}</div>}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary">
                <i className="fas fa-comments mr-2"></i>
                Nous contacter
              </Link>
            </div>
          </div>
          
          <div>
            <img
              src="/images/contact-image.jpg"
              alt="Contactez SAVEUR & DECO Events"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="pt-20">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <ContactSection />
    </div>
  );
};

export default Home;
