import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane, FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Hero Section with Background */}
      <div className="relative bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
              <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl mb-4">Contact Us</h1>
              <p className="text-lg text-gray-600 max-w-xl mb-6">
                We're here to help and answer any questions you might have. Reach out to us and we'll respond as soon as possible.
              </p>
              <div className="flex space-x-6 mt-6 justify-center md:justify-start">
                <a href="tel:+1234567890" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  <FaPhoneAlt className="w-6 h-6" />
                </a>
                <a href="mailto:info@absit.com" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  <FaEnvelope className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center md:justify-end relative group">
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 group-hover:shadow-xl border border-gray-100">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/Contact/Contactus.gif`} 
                  alt="Contact Us" 
                  className="h-48 md:h-64 lg:h-80 w-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-gray-800 font-medium text-sm bg-white/80 px-3 py-1 rounded-full inline-block">We'd love to hear from you!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full">
          {/* Contact Info Card 1 - Address */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 w-full h-full flex flex-col">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaMapMarkerAlt className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Our Location</h3>
            <p className="text-gray-600">
              IIIrd Floor, Arcade Silver,<br />
              Chappan, M.G. Road,<br />
              Indore – 452001, (MP),<br />
              INDIA
            </p>
          </div>

          {/* Contact Info Card 2 - Phone */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 w-full h-full flex flex-col">
            <div className="bg-gradient-to-br from-green-500 to-teal-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaPhoneAlt className="text-white text-3xl transform rotate-12" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Phone Number</h3>
            <p className="text-gray-600">
              +91 731 4044497<br />
              +91 731 2544539
            </p>
          </div>

          {/* Contact Info Card 3 - Email */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 w-full h-full flex flex-col">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaEnvelope className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
            <p className="text-gray-600">
              <span className="font-medium">Email:</span> mail@abssoftech.com<br />
              <span className="font-medium">Support:</span> support@abssoftech.com<br />
              <span className="font-medium">Careers:</span> careers@abssoftech.com
            </p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="md:flex">
            {/* Contact Form */}
            <div className="w-full md:w-2/3 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter subject"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your message"
                  ></textarea>
                </div>
                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                  >
                    <FaPaperPlane className="mr-2" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>

            {/* Map Section */}
            <div className="w-full p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-4 text-center">Our Location</h3>
              <div className="w-full rounded-xl overflow-hidden border border-gray-200" style={{ height: '400px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29452.45838712831!2d75.8793115!3d22.5751846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39629d6c8d6a2a0d%3A0x3d0f4e9b3c3bc0a5!2sPalasia%2C%20Indore%2C%20Madhya%20Pradesh%20452001!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin&z=14"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Palasia, Indore Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
