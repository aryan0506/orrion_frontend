import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-gold mb-6">
            About Orrion Electronics
          </h1>
          <p className="text-xl text-primary-gold/80 max-w-3xl mx-auto">
            Your trusted partner for premium electronic accessories.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary-gold">Our Story</h2>
            <p className="text-primary-gold/70 leading-relaxed">
              Founded in 2025, Orrion Electronics began with a simple mission: to provide 
              high-quality electronics accessories at affordable prices. What started as a 
              small venture has grown into a trusted brand serving customers across India.
            </p>
            <p className="text-primary-gold/70 leading-relaxed">
              We specialize in essential electronics accessories including USB drives, 
              chargers for all devices, data cables, and premium earbuds. Every product 
              in our catalog is carefully selected to meet our strict quality standards.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
            <h3 className="text-2xl font-bold text-primary-gold mb-6">Why Choose Orrion?</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-primary-gold mr-3 mt-1">✓</span>
                <span className="text-primary-gold/70">Premium quality products from trusted manufacturers</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-gold mr-3 mt-1">✓</span>
                <span className="text-primary-gold/70">Competitive pricing with regular discounts</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-gold mr-3 mt-1">✓</span>
                <span className="text-primary-gold/70">Fast and reliable shipping across India</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-gold mr-3 mt-1">✓</span>
                <span className="text-primary-gold/70">1-year warranty on all products</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-gold mr-3 mt-1">✓</span>
                <span className="text-primary-gold/70">24/7 customer support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
            <h3 className="text-2xl font-bold text-primary-gold mb-4">Our Mission</h3>
            <p className="text-primary-gold/70 leading-relaxed">
              To make premium electronics accessories accessible to everyone by offering 
              high-quality products at competitive prices, backed by exceptional customer service.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
            <h3 className="text-2xl font-bold text-primary-gold mb-4">Our Vision</h3>
            <p className="text-primary-gold/70 leading-relaxed">
              To become India's most trusted online destination for electronics accessories, 
              known for quality, reliability, and customer satisfaction.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-gray-900 to-primary-black rounded-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-primary-gold text-center mb-8">Our Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-gold mb-2">0</div>
              <div className="text-primary-gold/70">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-gold mb-2">4</div>
              <div className="text-primary-gold/70">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-gold mb-2">0</div>
              <div className="text-primary-gold/70">Cities Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-gold mb-2">4.8★</div>
              <div className="text-primary-gold/70">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary-gold mb-8">Our Commitment</h3>
          <p className="text-primary-gold/70 max-w-3xl mx-auto leading-relaxed">
            At Orrion Electronics, we're committed to providing you with the best shopping 
            experience. Our team works tirelessly to source the finest products, ensure 
            quality control, and deliver exceptional customer service. Your satisfaction 
            is our top priority.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;