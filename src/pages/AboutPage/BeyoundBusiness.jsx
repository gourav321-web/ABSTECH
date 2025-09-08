import React from 'react';

const BeyondBusiness = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Beyond <span className="text-black">Business</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with GIF */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center mb-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
              <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500">
                <img 
                  src="/assets/gif/Beyond.gif" 
                  alt="Beyond Business" 
                  className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-green-500 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -top-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-teal-500 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            <div className="lg:w-1/2 p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Corporate Social Responsibility</h2>
              <p className="text-lg text-gray-600 mb-6">
                We believe in giving back to the community and making a positive impact beyond our business operations. Our commitment to social responsibility is at the heart of everything we do.
              </p>
              <p className="text-lg text-gray-600">
                Through various initiatives, we strive to create sustainable value for all our stakeholders while making a meaningful difference in the communities we serve.
              </p>
            </div>
          </div>
          
          {/* Three Column Section */}
          <div className="mt-16">
            <div className="grid md:grid-cols-3 gap-8">
              {/* First Column */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <p className="text-black text-center">
                  Rapidly changing scenario in social development demands that organizations also gradually change their strategies and modus operandi to be in the mainstream of the process.
                </p>
              </div>

              {/* Second Column */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <p className="text-black text-center">
                  This holds true from local to global level. As more and more learning provides insight into the causes of success and failure of any intervention strategy, it requires that future course.
                </p>
              </div>

              {/* Third Column */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                  </svg>
                </div>
                <p className="text-black text-center">
                  Tuned for effective and efficient working. When this is seen and analyzed with respect to us it becomes much more demanding because we, as a socially responsible and sensitive corporate house.
                </p>
              </div>
            </div>
          </div>
          
          {/* Beyond Business Section */}
          <div className="mt-20 max-w-6xl mx-auto">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-black mb-6 text-center">
                Beyond Business
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-10 rounded-full"></div>
              
              <div className="prose max-w-none">
                <p className="text-black text-lg mb-6">
                  As a corporate citizen with consciences, AbsIT strives to cultivate a sustainable approach to conducting business. During our interaction with society we realize the huge responsibility on our shoulders.
                </p>
                <p className="text-black text-lg">
                  AbsIT is committed to create a positive impact on society and contribute to socio-economic development. AbsIT tries to pour a drive to awaken our employees, customers, investors and stakeholders, as well as the larger society spirit of responsibility – to ourselves, our environment and our civic system.
                </p>
              </div>
            </div>
          </div>
          
          {/* Responsibility Section */}
          <div className="mt-20 max-w-6xl mx-auto">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-black mb-6 text-center">
                Responsibility
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-10 rounded-full"></div>
              
              <div className="prose max-w-none">
                <p className="text-black text-lg mb-6">
                  This sense of responsibility is the result of a feeling that every achievement of the company is not reflected in its balance sheets. The relevance that a company achieves by it's socio-economic participation surpass the profit and loss measured by far.
                </p>
                <p className="text-black text-lg">
                  In order to contribute value back to society as our responsibility we have started number of initiatives by stepping out from the traditional operational area to the vast arena of corporate social responsibility.
                </p>
              </div>
            </div>
          </div>
          
          {/* Spectrum of Our Social Involvement */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center text-black mb-12">
              The Spectrum of Our Social Involvement
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Card 1: IT for Everyone */}
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-blue-500">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-center text-black mb-4">IT for Everyone</h3>
                <p className="text-black text-center">
                  Present day education is incomplete or not hasty to say useless without the proper knowledge of computers and other such technical equipment.
                </p>
              </div>
              
              {/* Card 2: Developmental Program */}
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-green-500">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-center text-black mb-4">Developmental Program</h3>
                <p className="text-black text-center">
                  AbsIt knows the problem today is not of unemployment but the actual problem is we don't have the right candidates to fit in for the right post. There are lots of vacancies waiting for the right talent.
                </p>
              </div>
              
              {/* Card 3: Satisfaction */}
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-purple-500">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-center text-black mb-4">Satisfaction</h3>
                <p className="text-black text-center">
                  In order to contribute value back to society as our responsibility, we have started number of initiatives through the traditional operational areas of corporate social responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeyondBusiness;