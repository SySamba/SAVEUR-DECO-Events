import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const storyInView = true;
  const valuesInView = true;
  const teamInView = true;

  const PageHeader = () => (
    <motion.section 
      className="relative py-32 text-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      />
      
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.h1 
            className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            À Propos de Nous
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Découvrez l'histoire et les valeurs qui font de SAVEUR & DECO Events votre partenaire de confiance
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );

  const StorySection = () => (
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
              src="/images/about-story.jpg"
              alt="Notre histoire"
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
            <h2 className="section-title text-left">Notre Histoire</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              SAVEUR & DECO Events est née d'une passion commune pour l'art culinaire et la décoration événementielle. 
              Fondée en 2020, notre entreprise s'est rapidement imposée comme une référence dans le Nord Pas de Calais.
            </p>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Nous avons commencé avec une vision simple : créer des expériences uniques qui marquent les esprits 
              et les cœurs. Chaque événement est pour nous l'occasion de raconter une histoire, votre histoire.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Aujourd'hui, après plus de 200 événements réalisés, nous continuons d'innover et de surprendre 
              nos clients avec des créations sur mesure qui reflètent leur personnalité et leurs envies.
            </p>
            
            <motion.div 
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {[
                { year: '2020', event: 'Création de l\'entreprise' },
                { year: '2021', event: 'Premier mariage organisé' },
                { year: '2022', event: '50 événements réalisés' },
                { year: '2024', event: '200+ événements et counting' }
              ].map((milestone, index) => (
                <motion.div 
                  key={index} 
                  className="text-center p-4 bg-secondary-100 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div 
                    className="font-playfair text-2xl font-bold text-primary-500 mb-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                  >
                    {milestone.year}
                  </motion.div>
                  <div className="text-gray-600 text-sm font-medium">{milestone.event}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );

  const ValuesSection = () => {
    const values = [
      {
        icon: 'fas fa-heart',
        title: 'Passion',
        description: 'Nous mettons tout notre cœur dans chaque projet, car votre bonheur est notre plus belle récompense.'
      },
      {
        icon: 'fas fa-star',
        title: 'Excellence',
        description: 'Nous visons l\'excellence dans chaque détail, des produits sélectionnés au service irréprochable.'
      },
      {
        icon: 'fas fa-handshake',
        title: 'Confiance',
        description: 'Nous construisons des relations durables basées sur la transparence et le respect mutuel.'
      },
      {
        icon: 'fas fa-lightbulb',
        title: 'Créativité',
        description: 'Nous innovons constamment pour vous proposer des concepts uniques et personnalisés.'
      },
      {
        icon: 'fas fa-users',
        title: 'Proximité',
        description: 'Nous restons à votre écoute tout au long du processus pour réaliser vos rêves.'
      },
      {
        icon: 'fas fa-leaf',
        title: 'Responsabilité',
        description: 'Nous privilégions les produits locaux et adoptons des pratiques respectueuses de l\'environnement.'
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
              Nos Valeurs
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Les principes qui guident notre travail au quotidien
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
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
                <motion.div 
                  className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.0 + index * 0.2 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <i className={value.icon}></i>
                </motion.div>
                <motion.h3 
                  className="font-playfair text-xl font-bold mb-4 text-gray-900"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.2 }}
                >
                  {value.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.2 }}
                >
                  {value.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    );
  };

  const StatsSection = () => {
    const stats = [
      { number: '200+', label: 'Événements Réalisés', icon: 'fas fa-calendar-check' },
      { number: '100%', label: 'Satisfaction Client', icon: 'fas fa-smile' },
      { number: '5', label: 'Villes Couvertes', icon: 'fas fa-map-marker-alt' },
      { number: '24h', label: 'Temps de Réponse', icon: 'fas fa-clock' }
    ];

    return (
      <motion.section 
        className="py-20 bg-primary-500 text-white"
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
              className="font-playfair text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Nos Chiffres Clés
            </motion.h2>
            <motion.p 
              className="text-primary-100 text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Des résultats qui parlent d'eux-mêmes
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.0 + index * 0.2 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <i className={stat.icon}></i>
                </motion.div>
                <motion.div 
                  className="font-playfair text-4xl font-bold mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.2 }}
                >
                  {stat.number}
                </motion.div>
                <motion.div 
                  className="text-primary-100"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.2 }}
                >
                  {stat.label}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    );
  };

  const TeamSection = () => (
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
            Notre Équipe
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Des professionnels passionnés à votre service
          </motion.p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: 'Marie Dupont',
              role: 'Fondatrice & Chef Événementiel',
              image: '/images/team-1.jpg',
              description: 'Passionnée par l\'art culinaire depuis plus de 10 ans'
            },
            {
              name: 'Jean Martin',
              role: 'Chef Cuisinier',
              image: '/images/team-2.jpg',
              description: 'Expert en gastronomie française et internationale'
            },
            {
              name: 'Sophie Leroy',
              role: 'Décoratrice',
              image: '/images/team-3.jpg',
              description: 'Créatrice de décors uniques et personnalisés'
            }
          ].map((member, index) => (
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
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <motion.div 
                className="p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.2 }}
              >
                <h3 className="font-playfair text-xl font-bold mb-2 text-gray-900">
                  {member.name}
                </h3>
                <div className="text-primary-500 font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );

  const CoverageSection = () => (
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
            Zone d'Intervention
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Nous nous déplaçons dans tout le Nord Pas de Calais et l'Île de France
          </motion.p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {['Lens', 'Lille', 'Valenciennes', 'Amiens', 'Île de France'].map((city, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-lg text-center"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div 
                className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white mx-auto mb-4"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <i className="fas fa-map-marker-alt"></i>
              </motion.div>
              <motion.h3 
                className="font-playfair text-lg font-bold text-gray-900"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              >
                {city}
              </motion.h3>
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
          <motion.p 
            className="text-gray-600 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.6 }}
          >
            Votre ville n'est pas dans la liste ? Contactez-nous pour étudier la faisabilité !
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="/contact" className="btn-primary">
              <i className="fas fa-phone mr-2"></i>
              Nous contacter
            </a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );

  return (
    <div className="pt-20">
      <PageHeader />
      <StorySection />
      <ValuesSection />
      <StatsSection />
      <TeamSection />
      <CoverageSection />
    </div>
  );
};

export default About;
