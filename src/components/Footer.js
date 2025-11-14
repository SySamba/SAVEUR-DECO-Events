import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulation d'envoi
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail('');
      // Reset après 3 secondes
      setTimeout(() => setIsSubscribed(false), 3000);
    }, 1000);
  };

  const services = [
    'Buffets Raffinés',
    'Cocktails Élégants',
    'Mignardises & Desserts',
    'Plateaux-Repas',
    'Décoration Sur Mesure',
    'Événements Complets'
  ];

  const quickLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/about' },
    { name: 'Nos Réalisations', path: '/gallery' },
    { name: 'Blog & Conseils', path: '/blog' },
    { name: 'Contact', path: '/contact' },
    { name: 'Demander un Devis', path: '/quote' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-primary-500 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-bounce mb-6">
            <i className="fas fa-envelope-open text-4xl text-white"></i>
          </div>
          <h3 className="font-playfair text-3xl font-bold text-white mb-4">
            Restez informé de nos actualités !
          </h3>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Recevez nos dernières réalisations, conseils d'experts et offres spéciales directement dans votre boîte mail.
          </p>
          
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                required
              />
              <button
                type="submit"
                disabled={isLoading || isSubscribed}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isSubscribed 
                    ? 'bg-green-500 text-white' 
                    : isLoading 
                      ? 'bg-white/20 text-white cursor-not-allowed' 
                      : 'bg-white text-primary-500 hover:bg-primary-50'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Envoi...</span>
                  </div>
                ) : isSubscribed ? (
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-check"></i>
                    <span>Inscrit !</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-paper-plane"></i>
                    <span>S'inscrire</span>
                  </div>
                )}
              </button>
            </div>
          </form>
          
          <p className="text-primary-200 text-sm mt-4">
            <i className="fas fa-lock mr-1"></i>
            Vos données sont protégées. Pas de spam, désinscription en un clic.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img src="/logo.png" alt="SAVEUR & DECO Events" className="h-10 w-auto" />
              <h3 className="font-playfair text-xl font-bold">SAVEUR & DECO</h3>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Votre partenaire de confiance pour tous vos événements dans le Nord Pas de Calais. 
              Traiteur et décoration événementielle depuis 2020.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/saveur_deco_events/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/saveur.deco.events"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a
                href="https://www.tiktok.com/@saveurdecoevens"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
              >
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-playfair text-xl font-bold text-primary-500 mb-4">Nos Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="text-gray-300 hover:text-primary-500 transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens Utiles */}
          <div>
            <h3 className="font-playfair text-xl font-bold text-primary-500 mb-4">Liens Utiles</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-primary-500 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-xl font-bold text-primary-500 mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-primary-500"></i>
                <a
                  href="tel:+33652065025"
                  className="text-gray-300 hover:text-primary-500 transition-colors duration-300"
                >
                  +33 6 52 06 50 25
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-primary-500"></i>
                <a
                  href="mailto:saveurdecoevents@gmail.com"
                  className="text-gray-300 hover:text-primary-500 transition-colors duration-300"
                >
                  saveurdecoevents@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt text-primary-500 mt-1"></i>
                <div className="text-gray-300">
                  <div>Nord Pas de Calais</div>
                  <div className="text-sm">Lens • Lille • Valenciennes</div>
                  <div className="text-sm">Amiens • Île de France</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-clock text-primary-500"></i>
                <div className="text-gray-300">
                  <div>Lun-Sam : 9h-19h</div>
                  <div className="text-sm">Réponse sous 24h</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} SAVEUR & DECO Events. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-primary-500 text-sm transition-colors duration-300">
              Mentions Légales
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-500 text-sm transition-colors duration-300">
              Politique de Confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-500 text-sm transition-colors duration-300">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
