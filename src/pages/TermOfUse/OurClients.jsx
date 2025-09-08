import React, { useEffect } from 'react';

const OurClients = () => {
  useEffect(() => {
    document.title = 'Our Clients | Absit';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with GIF */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Valued Clients</h1>
              <div className="w-24 h-1 bg-yellow-500 mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We are honored to work with a diverse range of clients across various industries, from innovative startups to established enterprises. Our client relationships are built on trust, quality, and mutual success.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to excellence has earned us the trust of industry leaders worldwide, who rely on our expertise to drive their digital transformation and business growth.
              </p>
            </div>
            <div className="relative w-full h-80 lg:h-96 group">
              {/* Floating cards background effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-50 to-amber-50 transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              
              {/* Main card */}
              <div className="relative h-full w-full bg-white rounded-2xl shadow-xl overflow-hidden border-8 border-white transform transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-1">
                {/* Image with gradient overlay */}
                <div className="relative h-full w-full overflow-hidden">
                  <img 
                    src="/assets/gif/Client.gif" 
                    alt="Our Valued Clients" 
                    className="w-full h-full object-cover transform transition-all duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-all duration-1000 delay-300"></div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/50 rounded-full transform scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 delay-200"></div>
                  
                  {/* Text overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-white mb-1">Our Clients</h3>
                    <p className="text-sm text-white/80 font-medium">Building lasting partnerships</p>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-yellow-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-orange-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              </div>
              
              {/* Floating dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mt-4 mb-8"></div>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              We provide comprehensive solutions tailored to meet your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 bg-blue-50 rounded-lg mb-4 flex items-center justify-center">
                <img src="/assets/Term/client1.png" alt="Search & Selection" className="h-12 w-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Search & Selection</h3>
              <p className="text-gray-600">
                Here we source, scan, identify, sort and access peak need of our clients. After this we tailored our product through our technically qualified, well-trained and rich experience.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 bg-green-50 rounded-lg mb-4 flex items-center justify-center">
                <img src="/assets/Term/client2.png" alt="Best Services" className="h-12 w-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Best Services</h3>
              <p className="text-gray-600">
                Once we are over with selection process we make ourselves ready for delivering the best to our clients. We provide our clients with the best of set-up and other related services.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 bg-purple-50 rounded-lg mb-4 flex items-center justify-center">
                <img src="/assets/Term/client3.png" alt="After Sales Services" className="h-12 w-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">After Sales Services</h3>
              <p className="text-gray-600">
                Establishing clients once we determined a mutual interest in specific client. Clients are contacted and apprised of the opportunity for updating their software.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 bg-yellow-50 rounded-lg mb-4 flex items-center justify-center">
                <img src="/assets/Term/client4.png" alt="Feedback" className="h-12 w-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Feedback</h3>
              <p className="text-gray-600">
                All clients' feedback is very important as they enable the business to focus on the quality of their customer/clients services and thus getting more competitive.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Clients Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Clients</h2>
            <div className="w-20 h-1 bg-yellow-500 mb-8"></div>
            <div className="prose max-w-none text-gray-600">
              <p className="mb-6">
                AbsIT serves a rich and diverse base of clients across India. We do measure our success in the success of our clients. We do try our level best by offering personalized services with the objective of meeting their requirements in most effective and efficient manner. We are committed to achieve maximum customer satisfaction. Our client services work in following cycle
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Planning Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Planning</h2>
            <div className="w-20 h-1 bg-yellow-500 mb-8"></div>
            <div className="prose max-w-none text-gray-600">
              <p>
                In this stage, we assess the needs and requirements of our client. The initial planning enables us in identifying the vision, goal & culture of the client. This understanding of the client's detail is attended and coordinated through uninterrupted communication. This step further leads to search strategy which helps in targeting on their specific requirement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurClients;