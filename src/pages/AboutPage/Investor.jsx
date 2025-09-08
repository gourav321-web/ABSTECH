import React from 'react';

const Investor = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Investor <span className="text-black">Relations</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with GIF */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
            <div className="lg:w-1/2 p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Investor Information</h2>
              <p className="text-lg text-gray-600">
                We are committed to creating long-term value for our shareholders through sustainable growth and transparent communication.
              </p>
            </div>
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-teal-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
              <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
                <img 
                  src="/assets/gif/Investors.gif" 
                  alt="Investor Relations" 
                  className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-teal-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
          </div>
          
          {/* Investor Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Financial Reports */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Financial Reports</h3>
              <p className="text-gray-600 mb-4">
                Access our latest financial reports, presentations, and earnings calls.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                View All Reports
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
            
            {/* Stock Information */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-500">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Stock Information</h3>
              <p className="text-gray-600 mb-4">
                Stay updated with our latest stock performance and historical data.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                View Stock Details
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>

            {/* Investor Resources */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-purple-500">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Investor Resources</h3>
              <p className="text-gray-600 mb-4">
                Access presentations, webcasts, and other investor resources.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                Explore Resources
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Our Investors Section */}
          <div className="mt-20 max-w-6xl mx-auto">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Investors</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="text-center">
                <p className="text-gray-700 text-lg mb-8">
                  Investors are individuals who invest in businesses looking for a higher return than they would see from more traditional investments. Many are successful entrepreneurs who want to help other entrepreneurs get their business off the ground. Usually they are the bridge from the self-funded stage of the business to the point that the business needs the level of funding that a venture capitalist would offer.
                </p>
                <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investor;