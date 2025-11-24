import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Quote = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    eventDate: '',
    guestCount: '',
    eventLocation: '',
    services: [],
    budget: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const totalSteps = 4;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (checked) {
        setFormData(prev => ({
          ...prev,
          services: [...prev.services, value]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          services: prev.services.filter(service => service !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Votre demande de devis a été envoyée avec succès ! Nous vous recontacterons sous 24h.');
    // Redirect to home or thank you page
  };

  const ProgressBar = () => (
    <motion.div 
      className="flex justify-between items-center mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <motion.div 
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              step <= currentStep ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 + step * 0.1 }}
            whileHover={{ scale: 1.1 }}
          >
            {step}
          </motion.div>
          {step < 4 && (
            <motion.div 
              className={`w-20 h-1 mx-2 ${
                step < currentStep ? 'bg-primary-500' : 'bg-gray-200'
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: step < currentStep ? 1 : 0.3 }}
              transition={{ duration: 0.5, delay: 0.8 + step * 0.1 }}
            ></motion.div>
          )}
        </div>
      ))}
    </motion.div>
  );

  const Step1 = () => (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h3 
        className="text-2xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Type d'événement
      </motion.h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { value: 'mariage', label: 'Mariage', icon: 'fas fa-heart' },
          { value: 'anniversaire', label: 'Anniversaire', icon: 'fas fa-birthday-cake' },
          { value: 'bapteme', label: 'Baptême', icon: 'fas fa-baby' },
          { value: 'entreprise', label: 'Événement d\'entreprise', icon: 'fas fa-briefcase' },
          { value: 'tabaski', label: 'Tabaski', icon: 'fas fa-star-and-crescent' },
          { value: 'autre', label: 'Autre événement', icon: 'fas fa-calendar' }
        ].map((type, index) => (
          <motion.button
            key={type.value}
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, eventType: type.value }))}
            className={`p-6 rounded-xl border-2 text-center transition-all duration-300 ${
              formData.eventType === type.value
                ? 'border-primary-500 bg-primary-50 text-primary-600'
                : 'border-gray-200 hover:border-primary-300'
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.i 
              className={`${type.icon} text-3xl mb-3 block`}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            ></motion.i>
            <span className="font-semibold">{type.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );

  const Step2 = () => (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h3 
        className="text-2xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Détails de l'événement
      </motion.h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de l'événement *
          </label>
          <motion.input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02 }}
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre d'invités *
          </label>
          <motion.select
            name="guestCount"
            value={formData.guestCount}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02 }}
          >
            <option value="">Sélectionnez</option>
            <option value="1-20">1-20 personnes</option>
            <option value="21-50">21-50 personnes</option>
            <option value="51-100">51-100 personnes</option>
            <option value="101-200">101-200 personnes</option>
            <option value="200+">Plus de 200 personnes</option>
          </motion.select>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Lieu de l'événement *
        </label>
        <motion.select
          name="eventLocation"
          value={formData.eventLocation}
          onChange={handleInputChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
          whileFocus={{ scale: 1.02 }}
        >
          <option value="">Sélectionnez une ville</option>
          <option value="lens">Lens</option>
          <option value="lille">Lille</option>
          <option value="valenciennes">Valenciennes</option>
          <option value="amiens">Amiens</option>
          <option value="ile-de-france">Île de France</option>
          <option value="autre">Autre (préciser dans le message)</option>
        </motion.select>
      </motion.div>
    </motion.div>
  );

  const Step3 = () => (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h3 
        className="text-2xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Services souhaités
      </motion.h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { value: 'buffet', label: 'Buffet', description: 'Buffets raffinés et variés', icon: 'fas fa-utensils' },
          { value: 'cocktail', label: 'Cocktails', description: 'Bar et cocktails élégants', icon: 'fas fa-cocktail' },
          { value: 'decoration', label: 'Décoration', description: 'Décoration sur mesure', icon: 'fas fa-palette' },
          { value: 'mignardises', label: 'Mignardises', description: 'Desserts et pâtisseries', icon: 'fas fa-birthday-cake' },
          { value: 'plateaux', label: 'Plateaux-repas', description: 'Solutions pratiques', icon: 'fas fa-briefcase' },
          { value: 'service', label: 'Service complet', description: 'Organisation de A à Z', icon: 'fas fa-calendar-check' }
        ].map((service, index) => (
          <motion.label
            key={service.value}
            className={`flex items-start space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
              formData.services.includes(service.value)
                ? 'border-primary-500 bg-primary-50 shadow-lg'
                : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            whileHover={{ 
              scale: 1.02,
              y: -2
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.input
              type="checkbox"
              value={service.value}
              checked={formData.services.includes(service.value)}
              onChange={handleInputChange}
              className="mt-1 w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
              whileHover={{ scale: 1.1 }}
            />
            <div className="flex items-start space-x-3 flex-1">
              <motion.div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  formData.services.includes(service.value)
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-500'
                }`}
                animate={formData.services.includes(service.value) ? {
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                } : {}}
                transition={{ duration: 0.5 }}
              >
                <i className={service.icon}></i>
              </motion.div>
              <div>
                <div className="font-semibold text-gray-900">{service.label}</div>
                <div className="text-sm text-gray-600">{service.description}</div>
              </div>
            </div>
          </motion.label>
        ))}
      </div>
    </motion.div>
  );

  const Step4 = () => (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h3 
        className="text-2xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Vos coordonnées
      </motion.h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              Prénom *
            </motion.span>
          </label>
          <motion.input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02, borderColor: "#CB9F5E" }}
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              Nom *
            </motion.span>
          </label>
          <motion.input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02, borderColor: "#CB9F5E" }}
          />
        </motion.div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              Email *
            </motion.span>
          </label>
          <motion.input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02, borderColor: "#CB9F5E" }}
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.8 }}
            >
              Téléphone *
            </motion.span>
          </label>
          <motion.input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            whileFocus={{ scale: 1.02, borderColor: "#CB9F5E" }}
          />
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            Message complémentaire
          </motion.span>
        </label>
        <motion.textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all duration-300"
          placeholder="Décrivez vos besoins spécifiques, contraintes, ou toute autre information utile..."
          whileFocus={{ scale: 1.02, borderColor: "#CB9F5E" }}
        />
      </motion.div>
    </motion.div>
  );

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <motion.section 
        className="relative py-20 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Image de fond */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')`
          }}
        />
        
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Demander un Devis
          </motion.h1>
          <motion.p 
            className="text-xl text-white/90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Obtenez un devis personnalisé en quelques minutes
          </motion.p>
        </div>
      </motion.section>

      {/* Form */}
      <motion.section 
        className="py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-8"
            whileHover={{ 
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
          >
            <ProgressBar />
            
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && <Step1 />}
              {currentStep === 2 && <Step2 />}
              {currentStep === 3 && <Step3 />}
              {currentStep === 4 && <Step4 />}
              
              <motion.div 
                className="flex justify-between mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                {currentStep > 1 && (
                  <motion.button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.i 
                      className="fas fa-arrow-left mr-2"
                      animate={{ x: [-2, 0, -2] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    ></motion.i>
                    Précédent
                  </motion.button>
                )}
                
                {currentStep < totalSteps ? (
                  <motion.button
                    type="button"
                    onClick={nextStep}
                    className="btn-primary ml-auto"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Suivant
                    <motion.i 
                      className="fas fa-arrow-right ml-2"
                      animate={{ x: [0, 2, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    ></motion.i>
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    className="btn-primary ml-auto relative overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(203, 159, 94, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 flex items-center">
                      <motion.i 
                        className="fas fa-paper-plane mr-2"
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          y: [0, -2, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      ></motion.i>
                      Envoyer ma demande
                    </span>
                  </motion.button>
                )}
              </motion.div>
            </form>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Quote;
