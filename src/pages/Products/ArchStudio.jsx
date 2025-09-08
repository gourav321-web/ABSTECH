import React from 'react';
import { Link } from 'react-router-dom';

const ArchStudio = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Arch Studio</h1>
          <p className="text-xl text-gray-600 max-w-6xl mx-auto">
            Transforming architectural visions into stunning realities
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="h-full">
            <div className="bg-white p-6 rounded-lg shadow-md h-full">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Building Lasting Client Relationships</h2>
              <p className="text-gray-600 mb-4">
                For any business to be a success, what one needs are satisfied, loyal customers. The qualities needed to build such relationships don't require high expertise but rather some smart moves.
              </p>
              <p className="text-gray-600 mb-4">
                Specifically for architects, the key to earning potential clients and ensuring their satisfaction lies in focused plan discussions. Arch Studio facilitates this process by providing the tools to clearly communicate and visualize your architectural concepts.
              </p>
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-3">Key Benefits:</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Streamlined client communication and collaboration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Intuitive tools for presenting and discussing plans</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Real-time visualization of design changes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Enhanced client engagement and satisfaction</span>
                  </li>
                </ul>
              </div>
            </div>
            
          </div>
          
          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-teal-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/archSoft.gif" 
                      alt="Arch Studio in action" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-teal-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500 delay-100"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-teal-400/5 rounded-2xl transform translate-z-[-1px] group-hover:translate-z-[-2px] transition-transform duration-700"></div>
            </div>
            <div className="mt-4 text-center text-sm text-gray-500 px-2">
              Arch Studio - Streamlining architectural design and client collaboration
            </div>
          </div>
        </div>

        {/* New Section */}
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              This is what Arch Studio exactly helps you in doing
            </h2>
            <p className="text-lg text-gray-600">
              Arch studio is designed keeping in mind all the above points for success. Arch studio's set of 2 DVD's enable you in making your discussion simple and appealing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* First Column */}
            <div className="flex flex-col gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/productimg/1card.png" 
                    alt="Enhance vision" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Enhance vision</h3>
                  <p className="text-gray-600">
                    Arch Studio's 2 DVD's set provide you a vivid range of plans, elevations, exteriors and interiors designed by the team of highly talented professionals on plot size of 15*40 and 50*60
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/productimg/3card.png" 
                    alt="Wide range of options" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Wide range of options</h3>
                  <p className="text-gray-600">
                    Arch studio is a collection of brilliant blend of Bathrooms, Beds, Blinds, Cabinets, Chairs, Children beds, Commercial Exteriors, Computer Cabinets
                  </p>
                </div>
              </div>
            </div>

            {/* Second Column */}
            <div className="flex flex-col gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/productimg/2card.png" 
                    alt="Experts work for reference" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Experts work for reference</h3>
                  <p className="text-gray-600">
                    Talking to your customers about all the techies and styles are like playing with jargons with them. This definitely will create huge communication hindrance.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/productimg/4card.png" 
                    alt="Instant rectification in plans" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Instant rectification in plans</h3>
                  <p className="text-gray-600">
                    This is one of the best and unique feature of Arch studio which serves as boom in client making business. Just Imagine- you can make changes in the DWG collection available at Arch studio.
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

export default ArchStudio;