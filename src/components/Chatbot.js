import React, { useState, useRef, useEffect } from 'react';
import { XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "Bonjour ! 👋 Je suis votre assistant virtuel SAVEUR & DECO Events. Comment puis-je vous aider aujourd'hui ?",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    { label: '💰 Demander un devis', action: 'devis' },
    { label: '🍽️ Nos services', action: 'services' },
    { label: '📞 Nous contacter', action: 'contact' },
    { label: '📸 Voir nos réalisations', action: 'realisations' }
  ];

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    const responses = {
      devis: "Je vous redirige vers notre formulaire de devis personnalisé. Vous pourrez y préciser tous vos besoins !",
      services: "Nous proposons : buffets raffinés, cocktails élégants, mignardises, plateaux-repas, et décoration sur mesure. Que souhaitez-vous savoir ?",
      contact: "Vous pouvez nous joindre au 06 52 06 50 25 ou par email à saveurdecoevents@gmail.com. Nous sommes là pour vous !",
      prix: "Nos tarifs varient selon vos besoins. Demandez un devis gratuit pour obtenir un prix personnalisé !",
      mariage: "Nous organisons des mariages complets : traiteur, décoration, service. Plus de 100 mariages réalisés avec succès !",
      realisations: "Découvrez nos plus beaux événements dans notre galerie ! Plus de 200 événements réalisés avec succès."
    };

    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return "Merci pour votre message ! Pour une réponse personnalisée, n'hésitez pas à nous contacter directement ou à demander un devis.";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const currentMessage = inputMessage;
    const userMessage = {
      id: Date.now(),
      content: currentMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        content: getBotResponse(currentMessage),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickAction = (action) => {
    const actionMessages = {
      devis: "Je souhaite demander un devis",
      services: "Quels sont vos services ?",
      contact: "Comment vous contacter ?",
      realisations: "Je veux voir vos réalisations"
    };

    const message = actionMessages[action];
    if (message) {
      const userMessage = {
        id: Date.now(),
        content: message,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      // Simulate bot response delay
      setTimeout(() => {
        const botResponse = {
          id: Date.now() + Math.random(),
          content: getBotResponse(message),
          sender: 'bot',
          timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-primary-500 text-white rounded-full shadow-lg hover:bg-primary-600 transition-all duration-300 hover:scale-110 z-40 ${
          isOpen ? 'hidden' : 'flex'
        } items-center justify-center`}
      >
        <i className="fas fa-utensils text-xl"></i>
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
          1
        </span>
      </button>

      {/* Chatbot Window */}
      <div className={`fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-2xl z-50 transition-all duration-300 ${
        isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}>
        {/* Header */}
        <div className="bg-primary-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <i className="fas fa-headset"></i>
            </div>
            <div>
              <h3 className="font-semibold">Assistant SAVEUR & DECO</h3>
              <p className="text-xs opacity-90">En ligne</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 p-1 rounded-full transition-colors duration-300"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs px-3 py-2 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'
                }`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction(action.action)}
                className="text-xs bg-secondary-200 text-primary-600 px-3 py-1 rounded-full hover:bg-primary-100 transition-colors duration-300"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tapez votre message..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300"
            >
              <PaperAirplaneIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
