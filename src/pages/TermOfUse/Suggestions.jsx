import React, { useState, useEffect } from 'react';

const Suggestions = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Suggestions | Absit';
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with GIF */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Your Suggestions</h1>
              <div className="w-24 h-1 bg-red-600 mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                We value your feedback and are committed to continuous improvement. Your suggestions help us enhance our services and create a better experience for everyone.
              </p>
            </div>
            <div className="relative w-full h-80 lg:h-96 group">
              {/* Floating cards background effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-50 to-pink-50 transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              
              {/* Main card */}
              <div className="relative h-full w-full bg-white rounded-2xl shadow-xl overflow-hidden border-8 border-white transform transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-1">
                {/* Image with gradient overlay */}
                <div className="relative h-full w-full overflow-hidden">
                  <img 
                    src="/assets/gif/Suggestion.gif" 
                    alt="Share your suggestions" 
                    className="w-full h-full object-cover transform transition-all duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-red-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-all duration-1000 delay-300"></div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/50 rounded-full transform scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 delay-200"></div>
                  
                  {/* Text overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-white mb-1">Your Voice Matters</h3>
                    <p className="text-sm text-white/80 font-medium">Share your thoughts with us</p>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-red-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-amber-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              </div>
              
              {/* Floating dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-red-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Absit is always looking</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-8"></div>
          <div className="prose text-gray-600 text-lg leading-relaxed text-left">
            <p className="mb-6">
              Absit is always looking for new, innovative, and creative ideas for making our company better. Your suggestions are taken very seriously and can have a large impact on our work environment and our ability to better serve our customers.
            </p>
            <p className="mb-6">
              BIG IDEAS are welcome but suggestions for small improvements are also encouraged. All ideas for improving Absit are welcomed.
            </p>
            <p>
              We are especially interested in suggestions for improving safety or working conditions, enhancing customer loyalty, increasing productivity or market share.
            </p>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Share Your Suggestions?</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto mt-4 mb-8"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-24 h-24 mx-auto mb-6 bg-red-50 rounded-full flex items-center justify-center">
                <img 
                  src="/assets/Term/suggestion1.png" 
                  alt="Exposure" 
                  className="h-16 w-auto"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Exposure</h3>
              <p className="text-gray-600">
                To the corporate world, to real life applications and to business world in general.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-24 h-24 mx-auto mb-6 bg-blue-50 rounded-full flex items-center justify-center">
                <img 
                  src="/assets/Term/suggestion2.png" 
                  alt="Opportunity" 
                  className="h-16 w-auto"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Opportunity</h3>
              <p className="text-gray-600">
                To apply thoughts, to prove yourself, to cherish your dreams and to be what you want to be.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-24 h-24 mx-auto mb-6 bg-green-50 rounded-full flex items-center justify-center">
                <img 
                  src="/assets/Term/suggestion3.png" 
                  alt="Experience" 
                  className="h-16 w-auto"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Experience</h3>
              <p className="text-gray-600">
                Business, Corporate, Real world applications, grown and a new world full of learning.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section - Moved to bottom */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h2>
                <p className="text-gray-600 mb-8">
                  We've received your suggestion and appreciate you taking the time to share your thoughts with us.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Submit Another Suggestion
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Share Your Thoughts</h2>
                <p className="text-gray-600 mb-8">
                  We're always looking for ways to improve. Please share your suggestions, feedback, or ideas with us.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Suggestion <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                      placeholder="Please share your thoughts, ideas, or suggestions with us..."
                      required
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-48 mx-auto flex justify-center py-3 px-4 border border-gray-800 rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                    >
                      Submit Suggestion
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suggestions;