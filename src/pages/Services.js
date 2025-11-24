import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Services = () => {
  // Suppression des hooks useInView pour éviter les boucles infinies
  // Utilisation d'animations simples avec des délais
  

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
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      />
      
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Éléments décoratifs animés */}
      <motion.div 
        className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-10 right-10 w-16 h-16 bg-white/5 rounded-full"
        animate={{ 
          y: [0, 20, 0],
          x: [0, -10, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Nos Services
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Une gamme complète de services pour faire de votre événement un moment inoubliable
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );

  const ServicesSection = () => {
    const services = [
      {
        title: 'Buffets Raffinés',
        description: 'Des buffets variés et élégants, préparés avec des produits de qualité pour ravir vos invités.',
        image: '/images/buffet-service.jpg',
        icon: 'fas fa-utensils',
        features: [
          'Produits frais et de saison',
          'Présentation soignée',
          'Adaptation aux régimes alimentaires',
          'Service professionnel',
          'Vaisselle incluse'
        ],
        price: 'À partir de 25€/pers'
      },
      {
        title: 'Cocktails Élégants',
        description: 'Des cocktails festifs et raffinés pour accompagner vos événements avec style et originalité.',
        image: '/images/cocktail-service.jpg',
        icon: 'fas fa-cocktail',
        features: [
          'Cocktails signature personnalisés',
          'Bar mobile professionnel',
          'Barman expérimenté',
          'Sélection de boissons premium',
          'Décoration du bar incluse'
        ],
        price: 'À partir de 15€/pers'
      },
      {
        title: 'Mignardises & Desserts',
        description: 'Entrées, plats et desserts préparés avec soin pour une expérience gustative mémorable.',
        image: '/images/desserts-service.jpg',
        icon: 'fas fa-birthday-cake',
        features: [
          'Pâtisseries artisanales',
          'Desserts personnalisés',
          'Présentation créative',
          'Options sans gluten/vegan',
          'Pièce montée sur demande'
        ],
        price: 'À partir de 8€/pers'
      },
      {
        title: 'Plateaux-Repas',
        description: 'Solutions pratiques et savoureuses pour vos événements d\'entreprise et réunions.',
        image: '/images/plateau-service.jpg',
        icon: 'fas fa-briefcase',
        features: [
          'Livraison ponctuelle',
          'Emballage écologique',
          'Menus équilibrés',
          'Adaptation aux contraintes',
          'Service clé en main'
        ],
        price: 'À partir de 12€/pers'
      },
      {
        title: 'Décoration Sur Mesure',
        description: 'Création d\'ambiances uniques qui reflètent votre personnalité et vos envies.',
        image: '/images/decoration-service.jpg',
        icon: 'fas fa-palette',
        features: [
          'Conception personnalisée',
          'Thèmes sur mesure',
          'Fleurs fraîches',
          'Éclairage d\'ambiance',
          'Installation et démontage'
        ],
        price: 'Devis personnalisé'
      },
      {
        title: 'Événements Complets',
        description: 'Organisation complète de votre événement de A à Z pour une tranquillité totale.',
        image: '/images/event-service.jpg',
        icon: 'fas fa-calendar-check',
        features: [
          'Coordination générale',
          'Gestion des prestataires',
          'Planning détaillé',
          'Suivi personnalisé',
          'Assistance le jour J'
        ],
        price: 'Sur devis'
      }
    ];

    return (
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <h2 className="section-title">Nos Services Détaillés</h2>
            <p className="section-subtitle">
              Chaque service est conçu pour répondre à vos besoins spécifiques
            </p>
          </motion.div>
          
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.6 + index * 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div 
                  className={index % 2 === 1 ? 'lg:col-start-2' : ''}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-2xl shadow-2xl w-full h-80 object-cover"
                  />
                </motion.div>
                
                <motion.div 
                  className={index % 2 === 1 ? 'lg:col-start-1' : ''}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.8 + index * 0.3 }}
                >
                  <motion.div 
                    className="flex items-center space-x-4 mb-6"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 2.0 + index * 0.3 }}
                  >
                    <motion.div 
                      className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl"
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 360,
                        backgroundColor: "#b8904f"
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <i className={service.icon}></i>
                    </motion.div>
                    <div>
                      <h3 className="font-playfair text-2xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                      <motion.div 
                        className="text-primary-500 font-semibold"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 2.2 + index * 0.3 }}
                      >
                        {service.price}
                      </motion.div>
                    </div>
                  </motion.div>
                  
                  <motion.p 
                    className="text-gray-600 text-lg mb-6 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 2.4 + index * 0.3 }}
                  >
                    {service.description}
                  </motion.p>
                  
                  <motion.div 
                    className="mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 2.6 + index * 0.3 }}
                  >
                    <h4 className="font-semibold text-gray-900 mb-4">Ce qui est inclus :</h4>
                    <motion.ul 
                      className="space-y-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 2.8 + index * 0.3 }}
                    >
                      {service.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 3.0 + index * 0.3 + featureIndex * 0.1 }}
                          whileHover={{ x: 10 }}
                        >
                          <motion.div 
                            className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center"
                            whileHover={{ scale: 1.2, rotate: 180 }}
                            transition={{ duration: 0.3 }}
                          >
                            <i className="fas fa-check text-white text-xs"></i>
                          </motion.div>
                          <span className="text-gray-600">{feature}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 3.2 + index * 0.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link to="/quote" className="btn-primary">
                      <i className="fas fa-calculator mr-2"></i>
                      Demander un devis
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    );
  };

  const ProcessSection = () => (
    <motion.section 
      className="py-20 bg-gray-50 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 4.0 }}
    >
      {/* Éléments décoratifs de fond */}
      <motion.div 
        className="absolute top-20 left-20 w-32 h-32 bg-primary-100 rounded-full opacity-30"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 right-20 w-24 h-24 bg-primary-200 rounded-full opacity-40"
        animate={{ 
          y: [0, -30, 0],
          x: [0, 20, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.2 }}
        >
          <h2 className="section-title">Notre Processus</h2>
          <p className="section-subtitle">
            Comment nous travaillons pour garantir votre satisfaction
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 4.4 }}
        >
          {[
            {
              step: '01',
              title: 'Consultation',
              description: 'Nous discutons de vos besoins, envies et budget lors d\'un premier échange.',
              icon: 'fas fa-comments',
              color: 'from-blue-400 to-blue-600'
            },
            {
              step: '02',
              title: 'Proposition',
              description: 'Nous créons une proposition personnalisée adaptée à votre événement.',
              icon: 'fas fa-lightbulb',
              color: 'from-yellow-400 to-yellow-600'
            },
            {
              step: '03',
              title: 'Planification',
              description: 'Nous organisons tous les détails et coordonnons les différents aspects.',
              icon: 'fas fa-calendar-alt',
              color: 'from-green-400 to-green-600'
            },
            {
              step: '04',
              title: 'Réalisation',
              description: 'Nous mettons en œuvre votre événement avec professionnalisme et passion.',
              icon: 'fas fa-star',
              color: 'from-purple-400 to-purple-600'
            }
          ].map((process, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 4.6 + index * 0.2 }}
              whileHover={{ 
                scale: 1.05,
                y: -10
              }}
            >
              <motion.div 
                className="relative mb-6"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 4.8 + index * 0.2 }}
              >
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-br ${process.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto shadow-lg`}
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.i 
                    className={process.icon}
                    animate={{ 
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  ></motion.i>
                </motion.div>
                <motion.div 
                  className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 5.0 + index * 0.2 }}
                  whileHover={{ scale: 1.2 }}
                >
                  {process.step}
                </motion.div>
              </motion.div>
              <motion.h3 
                className="font-playfair text-xl font-bold mb-3 text-gray-900"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 5.2 + index * 0.2 }}
              >
                {process.title}
              </motion.h3>
              <motion.p 
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 5.4 + index * 0.2 }}
              >
                {process.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );

  const PricingSection = () => {
    const pricingPlans = [
      {
        name: 'Essentiel',
        price: '25',
        description: 'Parfait pour les petits événements',
        features: [
          'Buffet simple',
          'Vaisselle incluse',
          'Service 4h',
          'Jusqu\'à 30 personnes',
          'Support téléphonique'
        ],
        popular: false
      },
      {
        name: 'Premium',
        price: '45',
        description: 'Notre offre la plus populaire',
        features: [
          'Buffet raffiné',
          'Cocktail d\'accueil',
          'Décoration de base',
          'Service 6h',
          'Jusqu\'à 80 personnes',
          'Coordination sur place'
        ],
        popular: true
      },
      {
        name: 'Prestige',
        price: 'Sur devis',
        description: 'Pour les événements d\'exception',
        features: [
          'Menu gastronomique',
          'Bar complet',
          'Décoration sur mesure',
          'Service illimité',
          'Nombre illimité d\'invités',
          'Chef de projet dédié'
        ],
        popular: false
      }
    ];

    return (
      <motion.section 
        className="py-20 bg-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 6.0 }}
      >
        {/* Éléments décoratifs */}
        <motion.div 
          className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full opacity-20"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 6.2 }}
          >
            <h2 className="section-title">Nos Formules</h2>
            <p className="section-subtitle">
              Des tarifs transparents adaptés à tous les budgets
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 6.4 }}
          >
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg p-8 border-2 ${plan.popular ? 'border-primary-500' : 'border-gray-200'}`}
                initial={{ 
                  opacity: 0, 
                  y: 50,
                  scale: plan.popular ? 1.05 : 1
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: plan.popular ? 1.05 : 1
                }}
                transition={{ duration: 0.6, delay: 6.6 + index * 0.2 }}
                whileHover={{ 
                  scale: plan.popular ? 1.1 : 1.05,
                  y: -10,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
              >
                {plan.popular && (
                  <motion.div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 6.8 + index * 0.2 }}
                  >
                    <motion.span 
                      className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                      animate={{ 
                        boxShadow: [
                          "0 0 20px rgba(203, 159, 94, 0.3)",
                          "0 0 30px rgba(203, 159, 94, 0.5)",
                          "0 0 20px rgba(203, 159, 94, 0.3)"
                        ]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity
                      }}
                    >
                      Plus populaire
                    </motion.span>
                  </motion.div>
                )}
                
                <motion.div 
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 7.0 + index * 0.2 }}
                >
                  <h3 className="font-playfair text-2xl font-bold mb-2 text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <motion.div 
                    className="text-4xl font-bold text-primary-500 mb-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 7.2 + index * 0.2 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {plan.price === 'Sur devis' ? plan.price : `${plan.price}€`}
                  </motion.div>
                  {plan.price !== 'Sur devis' && (
                    <div className="text-gray-500 text-sm">par personne</div>
                  )}
                </motion.div>
                
                <motion.ul 
                  className="space-y-3 mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 7.4 + index * 0.2 }}
                >
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={featureIndex} 
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 7.6 + index * 0.2 + featureIndex * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center"
                        whileHover={{ scale: 1.2, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <i className="fas fa-check text-white text-xs"></i>
                      </motion.div>
                      <span className="text-gray-600">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 7.8 + index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/quote"
                    className={`block w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg'
                        : 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
                    }`}
                  >
                    Choisir cette formule
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 8.0 }}
          >
            <p className="text-gray-600 mb-4">
              Besoin d'une solution sur mesure ? Contactez-nous pour un devis personnalisé.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/contact" className="btn-primary">
                <i className="fas fa-phone mr-2"></i>
                Nous contacter
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    );
  };

  return (
    <div className="pt-20">
      <PageHeader />
      <ServicesSection />
      <ProcessSection />
      <PricingSection />
    </div>
  );
};

export default Services;
