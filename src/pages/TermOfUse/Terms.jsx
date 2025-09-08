import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';

const Terms = () => {
  const location = useLocation();
  const isNestedRoute = location.pathname !== '/terms';

  useEffect(() => {
    document.title = 'Terms & Conditions | Absit';
  }, []);

  if (isNestedRoute) {
    return <Outlet />;
  }

  const termsItems = [
    {
      id: 1,
      name: 'Careers',
      description: 'Explore career opportunities and join our team of talented professionals.',
      path: '/terms/careers',
      icon: '💼',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 2,
      name: 'Employees',
      description: 'Information and resources for our valued employees.',
      path: '/terms/employees',
      icon: '👥',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      id: 3,
      name: 'Legal',
      description: 'Legal information, terms, and conditions for using our services.',
      path: '/terms/legal',
      icon: '⚖️',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      id: 4,
      name: 'Our Clients',
      description: 'Learn about our valued clients and success stories.',
      path: '/terms/our-clients',
      icon: '🤝',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    },
    {
      id: 5,
      name: 'Suggestions',
      description: 'Share your feedback and suggestions with us.',
      path: '/terms/suggestions',
      icon: '💡',
      bgColor: 'bg-red-100',
      textColor: 'text-red-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(/assets/Term/termimp1.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Terms of Use
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Important legal information and company policies
          </p>
        </div>
      </div>

      {/* New 3-Card Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-10 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02]">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-8 mx-auto text-4xl">
                📝
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Website Usage</h3>
              <p className="text-gray-600">
                The use of any product, service or feature available through the internet websites accessible at www.absit.co.in by any user of the website shall be governed by the following terms of use.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02]">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8 mx-auto text-4xl">
                🏢
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Company Information</h3>
              <p className="text-gray-600">
                This website is provided by ABS Softech Private Limited (aka Absit), a company incorporated under the Companies Act, 1956 of India, having its registered office at Arcade Silver, 56 Shops, Indore, India.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02]">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-8 mx-auto text-4xl">
                ✔️
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Purpose & Agreement</h3>
              <p className="text-gray-600">
                This website shall be used for informational purposes only. By using the website or downloading Materials from the website, You hereby agree to abide by the terms and conditions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Materials Present Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-10 rounded-xl shadow-md">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mb-6 mx-auto text-3xl text-yellow-500">
                ©️
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Materials Present</h2>
              <div className="w-16 h-1 bg-blue-500 mx-auto"></div>
            </div>
            
            <div className="prose max-w-none text-gray-700 space-y-6">
              <p className="text-gray-700 leading-relaxed">
                This website, including all Materials present (excluding any applicable third party materials), is the property of Absit and is copyrighted and protected by worldwide copyright laws and treaty provisions.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                You hereby agree to comply with all copyright laws worldwide in Your use of this website and to prevent any unauthorized copying of the Materials. Absit does not grant any express or implied rights under any patents, trademarks, copyrights or trade secret information.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Absit has business relationships with thousands of customers, suppliers, and others. For convenience and simplicity, words like joint venture, partnership, and partner are used to indicate business relationships involving common activities and interests.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Limited License Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Limited License</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Subject to the terms and conditions set forth in these Terms of Use, Absit grants You a non-exclusive, non-transferable, limited right to access, use and display this website and the Materials thereon. You agree not to interrupt or attempt to interrupt the operation of the website in any manner.
              </p>
              <p>
                Unless otherwise specified, the website is for Your personal and non-commercial use. You shall not modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information, software, products or services obtained from this website.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Third Party Content Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Third Party Content</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                You acknowledge and agree that the Third Party Content is not created or endorsed by Absit. The provision of Third Party Content is for general informational purposes only and does not constitute a recommendation or solicitation to purchase or sell any securities or shares or to make any other type of investment or investment decision.
              </p>
              <p>
                In addition, the Third Party Content is not intended to provide tax, legal or investment advice. You acknowledge that the Third Party Content provided to You is obtained from sources believed to be reliable, but that no guarantees are made by Absit or the providers of the Third Party Content as to its accuracy, completeness, timeliness.
              </p>
              <p>
                You agree not to hold Absit, any business offering products or services through the website, or the providers of Third Party Content liable for any investment decisions or other transactions You may make based on Your reliance on or use of such data, or any liability that may arise due to delays or interruptions in the delivery of the Third Party Content for any reason.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* No Warranties Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">No Warranties</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                This website, the information and materials on the site, and any software made available on the website, are provided without any representation or warranty, express or implied, of any kind, including, but not limited to, warranties of merchantability, non-infringement, or fitness for any particular purpose.
              </p>
              <p>
                There is no warranty of any kind, express or implied, regarding third party content. In spite of Absit's best endeavours, there is no warranty on behalf of Absit that this website will be free of any computer viruses.
              </p>
              <p>
                Some jurisdictions do not allow for the exclusion of implied warranties, so the above exclusions may not apply to you.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prohibited Use Section with Background Image */}
      <div 
        className="relative py-20 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url(${process.env.PUBLIC_URL}/assets/Term/termimg2.png)`
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Prohibited Use of the Website</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          </div>
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 text-gray-100 leading-relaxed text-lg">
              <p>
                As a condition of Your use of the website, You shall not use the website for any purpose(s) that is unlawful or prohibited by the Terms of Use. You shall not use the website in any manner that could damage, disable, overburden, or impair any Absit server, or the network(s) connected to any Absit server, or interfere with any other party's use and enjoyment of any services associated with the website.
              </p>
              <p>
                You shall not attempt to gain unauthorized access to any section of the website, other accounts, computer systems or networks connected to any Absit server or to any of the services associated with the website, through hacking, password mining or any other means. You shall not obtain or attempt to obtain any Materials or information through any means not intentionally made available through the website.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
