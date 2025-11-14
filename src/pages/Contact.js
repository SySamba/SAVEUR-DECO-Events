import React, { useState } from 'react';

const Contact = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;
  const formInView = true;
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    privacy: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Votre message a été envoyé avec succès ! Nous vous recontacterons bientôt.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        privacy: false
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const PageHeader = () => (
    <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow">
            Contactez-nous
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Nous sommes là pour répondre à toutes vos questions
          </p>
          <nav className="flex justify-center">
            <ol className="flex items-center space-x-2 text-primary-200">
              <li><a href="/" className="hover:text-white transition-colors">Accueil</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-white">Contact</li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );

  const ContactInfo = () => {
    const contactItems = [
      {
        icon: 'fas fa-phone',
        title: 'Téléphone',
        content: '+33 6 52 06 50 25',
        subtitle: 'Lun-Sam : 9h-19h',
        link: 'tel:+33652065025'
      },
      {
        icon: 'fas fa-envelope',
        title: 'Email',
        content: 'saveurdecoevents@gmail.com',
        subtitle: 'Réponse sous 24h',
        link: 'mailto:saveurdecoevents@gmail.com'
      },
      {
        icon: 'fas fa-map-marker-alt',
        title: 'Zone d\'intervention',
        content: 'Nord Pas de Calais',
        subtitle: 'Lens • Lille • Valenciennes • Amiens • Île de France',
        link: null
      }
    ];

    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {contactItems.map((item, index) => (
              <div key={index} className="text-center p-8 bg-gray-50 rounded-2xl card-hover">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                  <i className={item.icon}></i>
                </div>
                <h3 className="font-playfair text-xl font-bold mb-3 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-2">Appelez-nous directement</p>
                {item.link ? (
                  <a
                    href={item.link}
                    className="text-primary-500 font-semibold hover:text-primary-600 transition-colors"
                  >
                    {item.content}
                  </a>
                ) : (
                  <div className="text-primary-500 font-semibold">{item.content}</div>
                )}
                <p className="text-sm text-gray-500 mt-2">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const ContactForm = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${
          formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-12">
            <h2 className="section-title">Envoyez-nous un message</h2>
            <p className="section-subtitle">
              Nous vous répondrons dans les plus brefs délais
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="Votre prénom"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Sujet *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                >
                  <option value="">Choisissez un sujet</option>
                  <option value="devis">Demande de devis</option>
                  <option value="information">Demande d'information</option>
                  <option value="reservation">Réservation</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Votre message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Décrivez votre projet ou votre demande..."
                ></textarea>
              </div>
              
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  checked={formData.privacy}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="privacy" className="text-sm text-gray-600">
                  J'accepte que mes données soient utilisées pour traiter ma demande *
                </label>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane mr-2"></i>
                    Envoyer le message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );

  const FAQ = () => {
    const faqs = [
      {
        question: 'Combien de temps à l\'avance dois-je réserver ?',
        answer: 'Nous recommandons de nous contacter au moins 2-3 mois à l\'avance pour les grands événements comme les mariages. Pour les événements plus petits, 2-4 semaines suffisent généralement.'
      },
      {
        question: 'Proposez-vous des menus personnalisés ?',
        answer: 'Absolument ! Nous adaptons nos menus selon vos goûts, votre budget et les contraintes alimentaires de vos invités. Nous proposons également des options végétariennes, véganes et halal.'
      },
      {
        question: 'Quels sont vos tarifs ?',
        answer: 'Nos tarifs varient selon le type d\'événement, le nombre d\'invités et les services choisis. Nous proposons des formules à partir de 25€ par personne. Demandez un devis gratuit pour obtenir un prix personnalisé.'
      },
      {
        question: 'Vous déplacez-vous partout en France ?',
        answer: 'Notre zone principale d\'intervention couvre le Nord Pas de Calais (Lens, Lille, Valenciennes, Amiens) et l\'Île de France. Pour d\'autres régions, contactez-nous pour étudier la faisabilité.'
      }
    ];

    return (
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Questions Fréquentes</h2>
            <p className="section-subtitle">
              Trouvez rapidement les réponses à vos questions
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 flex items-center">
                  <i className="fas fa-question-circle text-primary-500 mr-3"></i>
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="pt-20">
      <PageHeader />
      <ContactInfo />
      <ContactForm />
      <FAQ />
    </div>
  );
};

export default Contact;
