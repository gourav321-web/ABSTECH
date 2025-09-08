import React from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';

const Products = () => {
  const location = useLocation();
  const isNestedRoute = location.pathname !== '/products';

  if (isNestedRoute) {
    return <Outlet />;
  }
  const products = [
    {
      id: 1,
      name: 'Msg Bar',
      description: 'Connect with any messaging platform without changing your existing software.',
      path: '/products/msg-bar',
      icon: '💬',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 2,
      name: 'Absolute SMSing',
      description: 'Fast and reliable SMS messaging solution for businesses of all sizes.',
      path: '/products/absolute-smsing',
      icon: '📱',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      id: 3,
      name: 'Training Programs',
      description: 'Comprehensive training programs for M.Tech, MCA, and BE students.',
      path: '/products/training',
      icon: '🎓',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Outlet />
      {/* Hero Section with Background Image */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(/assets/productimg/productImage1.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Innovative solutions designed to transform your business operations
          </p>
        </div>
      </div>

      {/* High Tech Digital Dining Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                High Tech Digital Dining
              </h2>
              <div className="w-20 h-1 bg-blue-600 mb-6"></div>
              <p className="text-lg text-gray-600">
                Hi-Tech Digital Dining the name says it all, a sophisticated system by AbsIT with forward-looking design, 
                clever features and exclusive Hi-tech technology providing fast and smart way of ordering at customers delight.
              </p>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-xl w-full max-w-6xl mx-auto">
              <div className="relative" style={{ paddingBottom: '56.25%' /* 16:9 Aspect Ratio */ }}>
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/qyB_RUCJbxM"
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CadMAX Tutorial Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              CadMAX Tutorial
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-6 mx-auto"></div>
            <p className="text-lg text-gray-600 mb-8">
              Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers, and among the designing software's AutoCAD leads the industry. AutoCAD package is widely used for design, drafting & management of a large range of civil engineering & architectural projects including building plans, site development, civil work detail drawings while 3D Max dynamic engineering model enables you to explore conceptual proposals and complete final designs much faster greatly reducing the time it takes to implement design changes and evaluate multiple scenarios.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center px-6 py-3 border-2 border-black text-black font-medium rounded-full hover:bg-black hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Read More
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* CadMAX Tutorial [Hindi] Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              CadMAX Tutorial [हिंदी]
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-6 mx-auto"></div>
            <div className="text-lg text-gray-600 text-justify max-w-6xl mx-auto">
              <p className="mb-4">
                कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर की प्रायोगिक उपयोगिता के साथ व्यापक विशेषज्ञता उपलब्ध कराते हैं। वास्तविक प्रोजेक्ट्स और कंपनियों के प्रति यह अंतर्दृष्टि प्रदान करते हैं कि किस तरह व्यावसायिक वातावरण में सॉफ्टवेअर का इस्तेमाल किया जाए और संबंधित समस्याओं को शीघ्र हल किया जाए।
              </p>
              <p className="mb-4">
                यही हमारा लक्ष्य है और इसीलिए कैडमैक्स डिजाइन किया गया है। कैडमैक्स ट्यूटोरियल्स उन विशेषज्ञों के प्रयासों का परिणाम हैं जिनकी पढ़ाई जा रही एप्लीकेशन की प्रायोगिक उपयोगिता पर गहरी पकड़ है।
              </p>
              <p>
                हम सिर्फ बेहतर तरीके से इतना ही नहीं जानते हैं कि क्या पढ़ाया जाना है बल्कि यह भी जानते हैं कि किस तरह पढ़ाया जाना है। समूचे कोर्स को इस प्रकार से डिजाइन किया गया है कि जटिल एप्लीकेशन्स को भी प्रशिक्षु सबसे आसान तरीके से सीख सके।
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rendering Engine 2010 Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Rendering Engine 2010
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-6 mx-auto"></div>
            <p className="text-lg text-gray-600">
              Rendering Engine is a plug-in software that can be additively used with 3D max, the product abet to bestow superior look and feel affect to the 3D renderings and advance the effects and appearance of the eventual creation, developing the realistic feel and upgrading of presentations.
            </p>
          </div>
        </div>
      </div>

      {/* Arch Studio Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Arch Studio
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-6 mx-auto"></div>
            <div className="text-lg text-gray-600 text-left">
              <p className="mb-6 text-lg text-gray-600">
                We got you covered with Arch Studio 2 DVD's library enthused with the archetype collection for the architectural sector. Build the art of digital presentation in the Architectural World and add more to the construction spirit by incredible JPG collection of: Bathrooms, Beds, Blinds, Cabinets, Chairs, Children beds, Commercial Exteriors, Computer Cabinets, Curtains, Dining Chairs, Doors, European Residential Exteriors, Interior Cabinets, Kitchen, Landscapes, Office interiors, Residential Exteriors, Room Interiors, Sofa sets, Stands, Tables, Wardrobes. Enhance your vision with the excellent blend of 2D and 3D designs in JPG, DWG and Max fortifying yourself with untouched assortment of astonishing fresh 3DViews along with Plans, Elevations set on 15×40 to 50×60 Plot sizes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Best of Architects Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Best of Architects
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-6 mx-auto"></div>
            <div className="max-w-4xl mx-auto text-left">
              <p className="text-lg text-gray-600">
                Is the first of its-kind product, providing innumerous ideas, concepts and opportunities in the state-of-the-art world of design coupled and limited only by your imagination. Here we are with thousands of Interiors, Exteriors (JPG Format), modifiable ready made plans with elevations and thousand of 2D gates & grills with Autocad compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
