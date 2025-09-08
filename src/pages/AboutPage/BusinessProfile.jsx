import React from 'react';
import { FaGraduationCap, FaUserTie, FaLightbulb, FaGlobe, FaBriefcase, FaLaptopCode } from 'react-icons/fa';

const BusinessProfile = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-black mb-12">
          Business Profile
        </h1>

        {/* Business Profile with Image Section */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Our Business Profile
            </h2>
            <p className="text-gray-600 mb-4">
              We are a dynamic and innovative company committed to delivering exceptional services and solutions to our clients worldwide. Our expertise spans across multiple industries, ensuring comprehensive support for all your business needs.
            </p>
            <p className="text-gray-600 mb-6">
              With a strong foundation built on integrity and excellence, we continuously strive to exceed expectations and set new benchmarks in the industry. Our dedicated team works tirelessly to provide tailored solutions that drive growth and success for our clients.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Industry-leading expertise</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Global reach with local presence</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Customer-focused approach</span>
              </li>
            </ul>
          </div>
          <div className="md:w-1/2 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
            <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
              <img 
                src="/assets/gif/Business1.gif" 
                alt="Business Operations" 
                className="rounded-lg w-full h-auto border-4 border-white shadow-inner"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-purple-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>

        {/* In the field of Education Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-black mb-4">
              In the field of Education
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Absit Training Card */}
              <div className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100 transform hover:-translate-y-1">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <FaGraduationCap className="text-white text-3xl" />
                </div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">Absit Training</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  One of those rare of the rarest programs for M. Tech, MCA and BE students where you get:
                </p>
              </div>

              {/* Identity Card */}
              <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300">
                  <FaUserTie className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-3">Identity</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  As a computer professional whose applications are running live, as an active citizen of India to contribute in their growth.
                </p>
              </div>

              {/* Satisfaction Card */}
              <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-100 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300">
                  <FaLightbulb className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-3">Satisfaction</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  To get what you wanted, to have an edge over others and to get trained in Industry specific state-of-the-art technologies.
                </p>
              </div>

              {/* Exposure Card */}
              <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-yellow-100 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300">
                  <FaGlobe className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-3">Exposure</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  To the corporate world, to real life applications and to business world in general.
                </p>
              </div>

              {/* Opportunity Card */}
              <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-red-100 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300">
                  <FaBriefcase className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-3">Opportunity</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  To apply thoughts, to prove yourself, to cherish your dreams and to be what you want to be.
                </p>
              </div>

              {/* Experience Card */}
              <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-100 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300">
                  <FaLaptopCode className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-3">Experience</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Absit Training is one of those rare of the rarest programs for M. Tech, MCA and BE students where you get.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* In the field of Marketing Section */}
        <div className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-black mb-8">
              In the field of Marketing
            </h2>
            
            <div className="max-w-4xl mx-auto bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Absolute SMSing</h3>
              <p className="text-gray-700">
                Absolute SMSing suite from the Absit is an initiative in upgrading the messaging world with the fastest and easy to use messaging features. Absolute SMSing offers the finest and effective messaging service via its Bulk SMSing, D-SMSing and Voice Calling applications.
              </p>
            </div>
          </div>
        </div>

        {/* In the field of Hospitality Section */}
        <div className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-black mb-8">
              In the field of Hospitality
            </h2>
            
            <div className="max-w-6xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">High Tech Digital Dining</h3>
                <p className="text-gray-700 mb-6">
                  As the name says it all, a sophisticated system by AbsIT with forward-looking design, clever features and exclusive Hi-tech technology providing fast and smart way of ordering at customers' delight.
                </p>
                
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                  <iframe 
                    className="w-full h-96 rounded-lg"
                    src="https://www.youtube.com/embed/qyB_RUCJbxM"
                    title="High Tech Digital Dining by AbsIT"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen>
                  </iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Civil & Architecture Products Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-black mb-12">
              Our products in the field of Civil & Architecture
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Product 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Best of Architects</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  Is the first of its-kind product, providing innumerous ideas, concepts and opportunities in the state-of-the-art world of design coupled and limited only by your imagination. Here we are with thousands of Interiors, Exteriors (JPG Format), modifiable ready made plans with elevations and thousands of 2D gates & grills with Autocad compatibility.
                </p>
              </div>

              {/* Product 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Monthly Updates of Best of Architects</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  We have also launched one year monthly updates of Best of Architects to keep the software updated.
                </p>
              </div>

              {/* Product 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Arch Studio</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  We got you covered with Arch Studio 2 DVD's library enthused with the archetype collection for the architectural sector. Build the art of digital presentation in the Architectural World and add more to the construction spirit by incredible JPG collection of Bathrooms, Beds, Blinds, Cabinets, Chairs, Children beds, Commercial Exteriors, Computer Cabinets.
                </p>
              </div>

              {/* Product 4 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-yellow-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Rendering Engine</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  Rendering Engine is a plug-in software that can be additively used with 3D max, the product abet to bestow superior look and feel affect to the 3D renderings and advance the effects and appearance of the eventual creation, developing the realistic feel and upgrading of presentations.
                </p>
              </div>

              {/* Product 5 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-red-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">CadMAX Tutorial</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers, and among the designing software's AutoCAD leads the industry. AutoCAD package is widely used for design, drafting & management of a large range of civil engineering & architectural projects including building plans.
                </p>
              </div>

              {/* Product 6 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-teal-100 transform hover:-translate-y-1 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">CadMAX Tutorial [Hindi]</h3>
                <p className="text-gray-600" dir="rtl">
                  कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर की प्रायोगिक उपयोगिता के साथ व्यापक विशेषज्ञता उपलब्ध कराते हैं। वास्तविक प्रोजेक्ट्स और कंपनियों के प्रति यह अंतर्दृष्टि प्रदान करते हैं कि किस तरह व्यावसायिक वातावरण में सॉफ्टवेअर का इस्तेमाल किया जाए और संबंधित समस्याओं को शीघ्र हल किया जाए।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;