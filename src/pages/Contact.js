import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-gold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-primary-gold/80 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
            <h2 className="text-2xl font-bold text-primary-gold mb-6">Send us a Message</h2>
            
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-primary-gold font-bold text-xl mb-2">Message Sent!</h3>
                <p className="text-primary-gold/70">
                  Thank you for contacting us. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-primary-gold font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-primary-gold font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-primary-gold font-semibold mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-primary-gold font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-gold text-primary-black py-3 px-6 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
              <h3 className="text-xl font-bold text-primary-gold mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="text-primary-gold mr-4 mt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-primary-gold font-semibold">Address</h4>
                    <p className="text-primary-gold/70">
                      123 Electronics Street<br />
                      Tech City, kanchghar Jabalpur<br />
                      Madhya Pradesh, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="text-primary-gold mr-4 mt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-primary-gold font-semibold">Phone</h4>
                    <p className="text-primary-gold/70">+91 8962529695</p>
                    <p className="text-primary-gold/70">+91 94793 52312</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="text-primary-gold mr-4 mt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-primary-gold font-semibold">Email</h4>
                    <p className="text-primary-gold/70">support@orrion.in</p>
                    <p className="text-primary-gold/70">sales@orrion.in</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="text-primary-gold mr-4 mt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-primary-gold font-semibold">Business Hours</h4>
                    <p className="text-primary-gold/70">
                      Monday - Friday: 9:00 AM - 7:00 PM<br />
                      Saturday: 10:00 AM - 6:00 PM<br />
                      Sunday: 11:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-gray-900 rounded-lg p-8 border border-primary-gold/20">
              <h3 className="text-xl font-bold text-primary-gold mb-6">Frequently Asked Questions</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-primary-gold font-semibold mb-2">What is your return policy?</h4>
                  <p className="text-primary-gold/70 text-sm">
                    We offer a 30-day return policy for all products in original condition.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-primary-gold font-semibold mb-2">Do you offer warranty?</h4>
                  <p className="text-primary-gold/70 text-sm">
                    Yes, all our products come with a 1-year manufacturer warranty.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-primary-gold font-semibold mb-2">How long does shipping take?</h4>
                  <p className="text-primary-gold/70 text-sm">
                    Standard shipping takes 3-5 business days. Express shipping is available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;