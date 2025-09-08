import React from 'react';

const BestofArchitects = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Best of Architects</h1>
          <p className="text-xl text-gray-700 max-w-6xl mx-auto leading-relaxed">
            Best of Architects contains thousands of Interiors, Exteriors (JPG format) across 20+ different categories to inspire your next project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800">Comprehensive Design Collection</h2>
            <p className="text-gray-600 leading-relaxed">
              Our extensive library includes residential exteriors, commercial exteriors, interiors, kitchens, rooms, bathrooms & toilets, wardrobes, doors, chairs, windows, beds, sofa-sets, pillows, decorations accessories, cabinets, stands, computer tables, TV stands and office interiors.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Featuring modifiable ready-made plans with elevations on different plot sizes and thousands of 2D gates and grills with AutoCAD compatibility, our collection helps you bring your most distinctive and remarkable designs to life.
            </p>
          </div>

          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-teal-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/bestArch.gif" 
                      alt="Best of Architects Showcase" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-teal-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500 delay-100"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-teal-400/5 rounded-2xl transform translate-z-[-1px] group-hover:translate-z-[-2px] transition-transform duration-700"></div>
            </div>
          </div>
        </div>

        {/* New 3-cards section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/arch1.png" 
                  alt="Architectural Solutions" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  Absit is the only company in the nation that offers a comprehensive line of architectural products, and Best of Architects is the first of its-kind products from Absit that opens opportunities in the state-of-the-art world of design coupled and limited only by your imagination.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/arch2.png" 
                  alt="House to Home" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  At this juncture you will reveal everything that is required for raising a house and followed by everything to create a home out of it. Whether you need best of interiors, Carving your thoughts is our most decisive trance and we work to trace the style of your imagination.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/arch3.png" 
                  alt="Endless Possibilities" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  There is no limit of the applicability of BOA for the imaginations of your innovative mind. It provides ideas and best of design concepts from around the world for Architects, Interior designers, Civil Engineers and Builders under one interface that would be very tough to get otherwise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestofArchitects;