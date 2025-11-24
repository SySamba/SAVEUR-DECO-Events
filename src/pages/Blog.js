import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Blog = () => {
  // Simplified - remove intersection observer to avoid infinite loops
  const heroInView = true;

  const blogPosts = [
    {
      id: 1,
      title: 'Comment organiser un mariage parfait en 10 étapes',
      excerpt: 'Découvrez nos conseils d\'experts pour organiser le mariage de vos rêves sans stress.',
      image: '/images/blog-mariage.jpg',
      category: 'Mariage',
      date: '15 Nov 2024',
      readTime: '5 min'
    },
    {
      id: 2,
      title: 'Les tendances décoration 2024 pour vos événements',
      excerpt: 'Explorez les dernières tendances en matière de décoration événementielle.',
      image: '/images/blog-decoration.jpg',
      category: 'Décoration',
      date: '10 Nov 2024',
      readTime: '3 min'
    },
    {
      id: 3,
      title: 'Menu de saison : nos suggestions pour l\'automne',
      excerpt: 'Découvrez nos idées de menus avec des produits de saison pour vos événements.',
      image: '/images/blog-menu.jpg',
      category: 'Cuisine',
      date: '5 Nov 2024',
      readTime: '4 min'
    }
  ];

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
          backgroundImage: `url('https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80')`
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
            Blog & Conseils
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Nos conseils d'experts pour réussir vos événements
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );

  return (
    <div className="pt-20">
      <PageHeader />
      
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article 
                key={post.id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <motion.div 
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.2 }}
                >
                  <motion.div 
                    className="flex items-center justify-between mb-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
                  >
                    <motion.span 
                      className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                    >
                      {post.category}
                    </motion.span>
                    <div className="text-sm text-gray-500 flex items-center space-x-2">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </motion.div>
                  <motion.h2 
                    className="font-playfair text-xl font-bold mb-3 text-gray-900 line-clamp-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                  >
                    {post.title}
                  </motion.h2>
                  <motion.p 
                    className="text-gray-600 mb-4 line-clamp-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1.0 + index * 0.2 }}
                  >
                    {post.excerpt}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.2 }}
                  >
                    <Link
                      to={`/blog/${post.id}`}
                      className="text-primary-500 font-semibold hover:text-primary-600 transition-colors"
                    >
                      Lire la suite →
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.article>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <motion.p 
              className="text-gray-600 mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              Plus d'articles arrivent bientôt ! Suivez-nous sur les réseaux sociaux pour ne rien manquer.
            </motion.p>
            <motion.div 
              className="flex justify-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <motion.a
                href="https://www.instagram.com/saveur_deco_events/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fab fa-instagram mr-2"></i>
                Suivre sur Instagram
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Blog;
