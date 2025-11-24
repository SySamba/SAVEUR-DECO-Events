import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {

  // Hero Section Component
  const HeroSection = () => (
    <motion.section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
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
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.h1 
            className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-shadow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Transformez vos événements en{' '}
            <motion.span 
              className="text-primary-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              souvenirs inoubliables
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl sm:text-2xl mb-8 text-shadow-sm max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Traiteur et décoration événementielle dans le Nord Pas de Calais. 
            L'alliance parfaite entre saveur et élégance pour tous vos événements.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/quote" className="btn-primary text-lg px-8 py-4">
                <i className="fas fa-calculator mr-3"></i>
                Demander un devis gratuit
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/gallery" className="btn-secondary text-lg px-8 py-4">
                <i className="fas fa-images mr-3"></i>
                Voir nos réalisations
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );

  // About Section Component
  const AboutSection = () => (
    <motion.section 
      className="py-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <motion.img
              src="/images/about-image.jpg"
              alt="Notre équipe SAVEUR & DECO Events"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="section-title text-left">À Propos de SAVEUR & DECO Events</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Basée dans le Nord Pas de Calais, SAVEUR & DECO Events est votre partenaire de confiance 
              pour tous vos événements. Nous transformons vos moments précieux en souvenirs inoubliables.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Notre mission : allier goût, élégance et convivialité dans chaque détail de vos événements.
            </p>
            
            <motion.div 
              className="grid grid-cols-2 gap-6 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {[
                { number: '200+', label: 'Événements Réalisés' },
                { number: '100%', label: 'Satisfaction Client' }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center p-6 bg-secondary-100 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div 
                    className="font-playfair text-3xl font-bold text-primary-500 mb-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/about" className="btn-primary">
                <i className="fas fa-arrow-right mr-2"></i>
                En savoir plus sur nous
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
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
      <motion.section 
        className="py-20 bg-gray-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Nos Services
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Une expérience gustative et visuelle unique, où chaque détail compte
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className="absolute top-4 left-4 w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1.0 + index * 0.2 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <i className={service.icon}></i>
                  </motion.div>
                </div>
                <motion.div 
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.2 }}
                >
                  <h3 className="font-playfair text-xl font-bold mb-3 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/services" className="btn-primary text-lg">
                <i className="fas fa-arrow-right mr-2"></i>
                Découvrir tous nos services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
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
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Nos Réalisations
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Découvrez quelques-uns de nos plus beaux événements
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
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
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/gallery" className="btn-primary text-lg">
                <i className="fas fa-images mr-2"></i>
                Voir toutes nos réalisations
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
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
