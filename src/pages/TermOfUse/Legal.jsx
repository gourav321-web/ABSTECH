import React, { useEffect } from 'react';

const Legal = () => {
  useEffect(() => {
    document.title = 'Legal Information | Absit';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with GIF */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Legal Information</h1>
              <div className="w-24 h-1 bg-purple-600 mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our legal framework ensures transparency and trust in all our operations. We are committed to maintaining the highest standards of legal compliance and data protection.
              </p>
            </div>
            <div className="relative w-full h-80 lg:h-96 group">
              {/* Floating cards background effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-50 to-blue-50 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              
              {/* Main card */}
              <div className="relative h-full w-full bg-white rounded-2xl shadow-xl overflow-hidden border-8 border-white transform transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-1">
                {/* Image with gradient overlay */}
                <div className="relative h-full w-full overflow-hidden">
                  <img 
                    src="/assets/gif/Legal.gif" 
                    alt="Legal Information" 
                    className="w-full h-full object-cover transform transition-all duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-all duration-1000 delay-300"></div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/50 rounded-full transform scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 delay-200"></div>
                  
                  {/* Text overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-white mb-1">Legal & Compliance</h3>
                    <p className="text-sm text-white/80 font-medium">Ensuring transparency and trust</p>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-purple-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              </div>
              
              {/* Floating dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Statement Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Privacy Statement</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-4xl mx-auto">
              The below sets out the practices of ABS Softech Private Limited (absit)
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-2 bg-purple-100 flex justify-center">
                <svg className="h-12 w-12 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Information Collected</h3>
                <p className="text-gray-600">
                  For each visitor to the website, our server does not recognize any information regarding your domain or e-mail address. Sessions of visitors are monitored, but the user remains anonymous.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-2 bg-blue-100 flex justify-center">
                <svg className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 014 0v2m-4 0h14m-4 0V5a2 2 0 114 0v2" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Website Collects</h3>
                <p className="text-gray-600">
                  The website collects only that information which is volunteered by the visitor, such as survey information, site registrations, and the e-mail addresses of those who communicate with us.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-2 bg-green-100 flex justify-center">
                <svg className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Information Usage</h3>
                <p className="text-gray-600">
                  The very limited information collected is not shared with other organizations for commercial purposes and is used solely for the benefit of our visitors to enhance their experience.
                </p>
              </div>
            </div>
          </div>
          
          {/* Email Policy Section */}
          <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-indigo-100 p-3 rounded-lg mr-6">
                <svg className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Email Policy</h2>
                <div className="prose max-w-none text-gray-600 space-y-4">
                  <p>
                    <strong>With respect to email addresses</strong><br />
                    We collect the e-mail addresses of those who communicate with us via e-mail. Information is volunteered by the visitor, such as survey information, site registrations, comments and/or questions from our visitors.
                  </p>
                  <p>
                    Such information is collected via direct submission from the individual visitor. We do not send e-mails as a form of solicitation. We may however, send you an email in response to any questions and/or comments you might have about our website.
                  </p>
                  <p>
                    Although your e-mail address is kept on file within our database, we will never use it to send you follow-up e-mails, or solicit you in any way.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimers Section */}
          <div className="mt-12 bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-red-100 p-3 rounded-lg mr-6">
                <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimers</h2>
                <div className="prose max-w-none text-gray-600">
                  <p>
                    Absit has taken reasonable precautions to ensure that your access to this website is secure and free from any viruses, trojans or similar destructive software. However, Absit does not, in any manner and for any purpose, warrant that your access to this website will be secure and free from any viruses, trojans or similar destructive software and you are hereby cautioned that Absit will not, UNDER ANY CIRCUMSTANCES, accept any liability for any damage sustained as a result of your accessing this website.
                  </p>
                  <p className="mt-4">
                    You are expressly advised to carry out your own security precautions and checks prior to and whilst accessing the website.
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

export default Legal;