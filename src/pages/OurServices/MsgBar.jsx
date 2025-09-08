import React from 'react';

const MsgBar = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            MSG <span className="text-black">Bar</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center mb-16 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="lg:w-1/2 p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Message Bar Solutions</h2>
              <p className="text-lg text-gray-600">
                Innovative message bar solutions to enhance user engagement and communication.
              </p>
            </div>
            <div className="lg:w-1/2 h-80 lg:h-96 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-teal-400 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-full h-full bg-white p-1.5 rounded-xl shadow-lg">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-teal-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img 
                    src="/assets/gif/Msgbar.gif" 
                    alt="Message Bar Solutions" 
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700 ease-out p-2"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
                <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150"></div>
              </div>
            </div>
          </div>
          
          {/* WhatsApp Business Solutions */}
          <div className="mt-20">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-500">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.5 8c0 1.5-.5 3.5-2.9 4.3.3 1.5 1 2.7 2.3 3.4-.2.5-.8 1.6-1.2 2.1-.6.7-1.2.7-2.2.3-1.2-.4-4.3-1.4-7.1-4.1C3.8 11.8 3 9.6 3.6 8.4c-.3-.9.2-1.5.8-2.1.6-.6 1.6-1.7 2.7-1.7.9 0 1.4.6 1.9 1.3.5.7.8 1.4 1.1 1.1.3-.3 1.4-1.7 1.8-2.2.3-.5.6-.6 1.1-.6h.5c.4 0 1.1.1 1.7 1.1.6 1 .3 1.9.2 2.1z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Business Solutions</h3>
                <p className="text-gray-600">
                  WhatsApp has created two options for business solutions that are suitable for the conversation volume a company currently has and plans for in the future.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-600">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Global Reach</h3>
                <p className="text-gray-600">
                  Reach 2 billion users with our WhatsApp Business solution. Connect to your users with the most popular chat app globally! With Absit's officially supported API for WhatsApp Business.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-700">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Growing User Base</h3>
                <p className="text-gray-600">
                  The short answer—to all these questions—is yes. 75% of the world uses messaging, and this number will keep growing across a wide variety of demographic groups.
                </p>
              </div>
            </div>
          </div>
          
          {/* Our Message Bar Platform Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Message Bar Platform</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-8"></div>
              <p className="text-gray-700 max-w-6xl mx-auto text-lg">
                MSG Bar provides an intuitive platform for creating and managing message bars that capture attention and drive user engagement. 
                Whether you need to announce promotions, share important updates, or guide users through your application, 
                our solution makes it easy to communicate effectively.
              </p>
            </div>

            {/* YouTube Video Card */}
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <iframe 
                  className="w-full h-[500px]"
                  src="https://www.youtube.com/embed/GcaADegbcgg" 
                  title="Message Bar Solutions by Absit" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
              </div>
            </div>
          </div>

          {/* Why Choose Our Digital Agency Section */}
          <div className="mt-20 bg-white rounded-2xl shadow-xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose Our Digital Agency</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-8"></div>
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-700 text-lg leading-relaxed">
                  WhatsApp continues to grow on different fronts. In terms of usage, it has steadily grown from 30 billion messages sent worldwide per day in 2015, to 65 billion in 2018. This means that WhatsApp is not only one of the most downloaded apps, but also one of the most used. For companies, this means that their customers are tuned in to every WhatsApp message that comes their way.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {/* Stat 1 */}
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">2B+</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Active Users</h3>
                <p className="text-gray-600">Worldwide WhatsApp user base</p>
              </div>
              
              {/* Stat 2 */}
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-teal-600 mb-2">65B+</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Daily Messages</h3>
                <p className="text-gray-600">Sent globally on WhatsApp</p>
              </div>
              
              {/* Stat 3 */}
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Open Rate</h3>
                <p className="text-gray-600">Higher engagement than email</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MsgBar;