import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const servicesInView = true;
  const pricingInView = true;

  const PageHeader = () => (
    <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow">
            Nos Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Une gamme complète de services pour faire de votre événement un moment inoubliable
          </p>
          <nav className="flex justify-center">
            <ol className="flex items-center space-x-2 text-primary-200">
              <li><a href="/" className="hover:text-white transition-colors">Accueil</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-white">Services</li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="section-title">Nos Services Détaillés</h2>
            <p className="section-subtitle">
              Chaque service est conçu pour répondre à vos besoins spécifiques
            </p>
          </div>
          
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-${index * 200} ${
                  servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-2xl shadow-2xl w-full h-80 object-cover"
                  />
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl">
                      <i className={service.icon}></i>
                    </div>
                    <div>
                      <h3 className="font-playfair text-2xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                      <div className="text-primary-500 font-semibold">{service.price}</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">Ce qui est inclus :</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-3">
                          <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-white text-xs"></i>
                          </div>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link to="/quote" className="btn-primary">
                    <i className="fas fa-calculator mr-2"></i>
                    Demander un devis
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const ProcessSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Notre Processus</h2>
          <p className="section-subtitle">
            Comment nous travaillons pour garantir votre satisfaction
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Consultation',
              description: 'Nous discutons de vos besoins, envies et budget lors d\'un premier échange.',
              icon: 'fas fa-comments'
            },
            {
              step: '02',
              title: 'Proposition',
              description: 'Nous créons une proposition personnalisée adaptée à votre événement.',
              icon: 'fas fa-lightbulb'
            },
            {
              step: '03',
              title: 'Planification',
              description: 'Nous organisons tous les détails et coordonnons les différents aspects.',
              icon: 'fas fa-calendar-alt'
            },
            {
              step: '04',
              title: 'Réalisation',
              description: 'Nous mettons en œuvre votre événement avec professionnalisme et passion.',
              icon: 'fas fa-star'
            }
          ].map((process, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto">
                  <i className={process.icon}></i>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {process.step}
                </div>
              </div>
              <h3 className="font-playfair text-xl font-bold mb-3 text-gray-900">
                {process.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {process.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            pricingInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="section-title">Nos Formules</h2>
            <p className="section-subtitle">
              Des tarifs transparents adaptés à tous les budgets
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg p-8 border-2 transition-all duration-1000 delay-${index * 200} ${
                  pricingInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } ${plan.popular ? 'border-primary-500 scale-105' : 'border-gray-200 hover:border-primary-300'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Plus populaire
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="font-playfair text-2xl font-bold mb-2 text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-primary-500 mb-2">
                    {plan.price === 'Sur devis' ? plan.price : `${plan.price}€`}
                  </div>
                  {plan.price !== 'Sur devis' && (
                    <div className="text-gray-500 text-sm">par personne</div>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                        <i className="fas fa-check text-white text-xs"></i>
                      </div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/quote"
                  className={`w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
                  }`}
                >
                  Choisir cette formule
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Besoin d'une solution sur mesure ? Contactez-nous pour un devis personnalisé.
            </p>
            <Link to="/contact" className="btn-primary">
              <i className="fas fa-phone mr-2"></i>
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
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
