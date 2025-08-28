import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Star, Clock, Truck, Shield } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, role } = useSelector(state => state.auth);
  const { products } = useSelector(state => state.products);

  const features = [
    {
      icon: Star,
      title: 'Premium Quality',
      description: 'Fresh ingredients and authentic flavors in every bite',
    },
    {
      icon: Clock,
      title: 'Fast Service',
      description: 'Quick preparation and delivery to satisfy your cravings',
    },
    {
      icon: Truck,
      title: 'Home Delivery',
      description: 'Hot and fresh food delivered right to your doorstep',
    },
    {
      icon: Shield,
      title: 'Safe & Hygienic',
      description: 'Maintaining highest standards of food safety and hygiene',
    },
  ];

  const getDashboardLink = () => {
    switch (role) {
      case 'admin': return '/admin/dashboard';
      case 'manager': return '/manager/dashboard';
      default: return '/menu';
    }
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-orange-500 via-orange-500 to-orange-500 rounded-3xl text-white mx-4">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-red-700">Fried Universe</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Experience the ultimate fast food  with delicious food and seamless operations
          </p>
          
          {isAuthenticated ? (
            <Link
              to={getDashboardLink()}
              className="inline-block bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Go to {role === 'admin' ? 'Admin' : role === 'manager' ? 'Manager' : ''} Dashboard
            </Link>
          ) : (
            <div className="space-x-4">
              <Link
                to="/register"
                className="inline-block bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-red-600 transition-all transform hover:scale-105"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose FranchiseEats?</h2>
          <p className="text-xl text-gray-600">Experience excellence in every aspect of our service</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50 rounded-3xl mx-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Menu Items</h2>
          <p className="text-xl text-gray-600">Taste our most popular and delicious offerings</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {products.slice(0, 4).map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-red-600">Rs{product.price}</span>
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm">
                    {product.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link
            to={isAuthenticated && role === 'customer' ? '/menu' : '/login'}
            className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full font-bold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105"
          >
            View Full Menu
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Experience FranchiseEats?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers and franchise partners worldwide
          </p>
          
          {!isAuthenticated && (
            <div className="space-x-4">
              <Link
                to="/register"
                className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105"
              >
                Start Your Journey
              </Link>
              <Link
                to="/login"
                className="inline-block bg-gray-200 text-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-300 transition-all transform hover:scale-105"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;