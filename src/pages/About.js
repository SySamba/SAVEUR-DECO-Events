import React from 'react';

const About = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const storyInView = true;
  const valuesInView = true;
  const teamInView = true;

  const PageHeader = () => (
    <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow">
            À Propos de Nous
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Découvrez l'histoire et les valeurs qui font de SAVEUR & DECO Events votre partenaire de confiance
          </p>
          <nav className="flex justify-center">
            <ol className="flex items-center space-x-2 text-primary-200">
              <li><a href="/" className="hover:text-white transition-colors">Accueil</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-white">À Propos</li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );

  const StorySection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 delay-200 ${
            storyInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <img
              src="/images/about-story.jpg"
              alt="Notre histoire"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
          
          <div className={`transition-all duration-1000 delay-400 ${
            storyInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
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
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { year: '2020', event: 'Création de l\'entreprise' },
                { year: '2021', event: 'Premier mariage organisé' },
                { year: '2022', event: '50 événements réalisés' },
                { year: '2024', event: '200+ événements et counting' }
              ].map((milestone, index) => (
                <div key={index} className="text-center p-4 bg-secondary-100 rounded-xl">
                  <div className="font-playfair text-2xl font-bold text-primary-500 mb-2">
                    {milestone.year}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">{milestone.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="section-title">Nos Valeurs</h2>
            <p className="section-subtitle">
              Les principes qui guident notre travail au quotidien
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-2xl shadow-lg text-center card-hover transition-all duration-1000 delay-${index * 100} ${
                  valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                  <i className={value.icon}></i>
                </div>
                <h3 className="font-playfair text-xl font-bold mb-4 text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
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
      <section className="py-20 bg-primary-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Nos Chiffres Clés
            </h2>
            <p className="text-primary-100 text-lg">
              Des résultats qui parlent d'eux-mêmes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  <i className={stat.icon}></i>
                </div>
                <div className="font-playfair text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-primary-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const TeamSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          teamInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="section-title">Notre Équipe</h2>
          <p className="section-subtitle">
            Des professionnels passionnés à votre service
          </p>
        </div>
        
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-300 ${
          teamInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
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
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="font-playfair text-xl font-bold mb-2 text-gray-900">
                  {member.name}
                </h3>
                <div className="text-primary-500 font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const CoverageSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Zone d'Intervention</h2>
          <p className="section-subtitle">
            Nous nous déplaçons dans tout le Nord Pas de Calais et l'Île de France
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {['Lens', 'Lille', 'Valenciennes', 'Amiens', 'Île de France'].map((city, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center card-hover">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900">{city}</h3>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Votre ville n'est pas dans la liste ? Contactez-nous pour étudier la faisabilité !
          </p>
          <a href="/contact" className="btn-primary">
            <i className="fas fa-phone mr-2"></i>
            Nous contacter
          </a>
        </div>
      </div>
    </section>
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
