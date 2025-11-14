import React, { useState } from 'react';
import { Link } from 'react-router-dom';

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
    <div className="flex justify-between items-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
            step <= currentStep ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            {step}
          </div>
          {step < 4 && (
            <div className={`w-20 h-1 mx-2 ${
              step < currentStep ? 'bg-primary-500' : 'bg-gray-200'
            }`}></div>
          )}
        </div>
      ))}
    </div>
  );

  const Step1 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center mb-8">Type d'événement</h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { value: 'mariage', label: 'Mariage', icon: 'fas fa-heart' },
          { value: 'anniversaire', label: 'Anniversaire', icon: 'fas fa-birthday-cake' },
          { value: 'bapteme', label: 'Baptême', icon: 'fas fa-baby' },
          { value: 'entreprise', label: 'Événement d\'entreprise', icon: 'fas fa-briefcase' },
          { value: 'tabaski', label: 'Tabaski', icon: 'fas fa-star-and-crescent' },
          { value: 'autre', label: 'Autre événement', icon: 'fas fa-calendar' }
        ].map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, eventType: type.value }))}
            className={`p-6 rounded-xl border-2 text-center transition-all duration-300 ${
              formData.eventType === type.value
                ? 'border-primary-500 bg-primary-50 text-primary-600'
                : 'border-gray-200 hover:border-primary-300'
            }`}
          >
            <i className={`${type.icon} text-3xl mb-3 block`}></i>
            <span className="font-semibold">{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const Step2 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center mb-8">Détails de l'événement</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de l'événement *
          </label>
          <input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre d'invités *
          </label>
          <select
            name="guestCount"
            value={formData.guestCount}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Sélectionnez</option>
            <option value="1-20">1-20 personnes</option>
            <option value="21-50">21-50 personnes</option>
            <option value="51-100">51-100 personnes</option>
            <option value="101-200">101-200 personnes</option>
            <option value="200+">Plus de 200 personnes</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Lieu de l'événement *
        </label>
        <select
          name="eventLocation"
          value={formData.eventLocation}
          onChange={handleInputChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">Sélectionnez une ville</option>
          <option value="lens">Lens</option>
          <option value="lille">Lille</option>
          <option value="valenciennes">Valenciennes</option>
          <option value="amiens">Amiens</option>
          <option value="ile-de-france">Île de France</option>
          <option value="autre">Autre (préciser dans le message)</option>
        </select>
      </div>
    </div>
  );

  const Step3 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center mb-8">Services souhaités</h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { value: 'buffet', label: 'Buffet', description: 'Buffets raffinés et variés' },
          { value: 'cocktail', label: 'Cocktails', description: 'Bar et cocktails élégants' },
          { value: 'decoration', label: 'Décoration', description: 'Décoration sur mesure' },
          { value: 'mignardises', label: 'Mignardises', description: 'Desserts et pâtisseries' },
          { value: 'plateaux', label: 'Plateaux-repas', description: 'Solutions pratiques' },
          { value: 'service', label: 'Service complet', description: 'Organisation de A à Z' }
        ].map((service) => (
          <label
            key={service.value}
            className={`flex items-start space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
              formData.services.includes(service.value)
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-primary-300'
            }`}
          >
            <input
              type="checkbox"
              value={service.value}
              checked={formData.services.includes(service.value)}
              onChange={handleInputChange}
              className="mt-1 w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
            />
            <div>
              <div className="font-semibold text-gray-900">{service.label}</div>
              <div className="text-sm text-gray-600">{service.description}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );

  const Step4 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center mb-8">Vos coordonnées</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prénom *
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom *
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Message complémentaire
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          placeholder="Décrivez vos besoins spécifiques, contraintes, ou toute autre information utile..."
        ></textarea>
      </div>
    </div>
  );

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Demander un Devis
          </h1>
          <p className="text-xl text-primary-100">
            Obtenez un devis personnalisé en quelques minutes
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <ProgressBar />
            
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && <Step1 />}
              {currentStep === 2 && <Step2 />}
              {currentStep === 3 && <Step3 />}
              {currentStep === 4 && <Step4 />}
              
              <div className="flex justify-between mt-8">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Précédent
                  </button>
                )}
                
                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="btn-primary ml-auto"
                  >
                    Suivant
                    <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-primary ml-auto"
                  >
                    <i className="fas fa-paper-plane mr-2"></i>
                    Envoyer ma demande
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
