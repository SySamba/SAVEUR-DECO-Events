import React from 'react';
import { Link } from 'react-router-dom';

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
    <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6 text-shadow">
            Blog & Conseils
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Nos conseils d'experts pour réussir vos événements
          </p>
          <nav className="flex justify-center">
            <ol className="flex items-center space-x-2 text-primary-200">
              <li><a href="/" className="hover:text-white transition-colors">Accueil</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-white">Blog</li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );

  return (
    <div className="pt-20">
      <PageHeader />
      
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <div className="text-sm text-gray-500 flex items-center space-x-2">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h2 className="font-playfair text-xl font-bold mb-3 text-gray-900 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-primary-500 font-semibold hover:text-primary-600 transition-colors"
                  >
                    Lire la suite →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Plus d'articles arrivent bientôt ! Suivez-nous sur les réseaux sociaux pour ne rien manquer.
            </p>
            <div className="flex justify-center space-x-4">
              <a
                href="https://www.instagram.com/saveur_deco_events/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <i className="fab fa-instagram mr-2"></i>
                Suivre sur Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
